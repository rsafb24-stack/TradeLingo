import React, { useState, useEffect } from 'react';
import { VirtualPortfolio, Position, PaperOrder, ClosedTrade, AssetTicker, MissionType } from '../../types';
import { INITIAL_TICKERS, calculateSMA, calculateRSI } from '../../data/marketData';
import { LineChart as ChartIcon, TrendingUp, TrendingDown, DollarSign, ShieldAlert, CheckCircle2, ArrowUpRight, ArrowDownRight, RefreshCw, Sparkles } from 'lucide-react';

interface PaperArenaProps {
  portfolio: VirtualPortfolio;
  onUpdatePortfolio: (newPortfolio: VirtualPortfolio) => void;
  onMissionEvent?: (type: MissionType, amount?: number) => void;
  darkMode: boolean;
  onOpenAITutor: () => void;
}

export const PaperArena: React.FC<PaperArenaProps> = ({
  portfolio,
  onUpdatePortfolio,
  onMissionEvent,
  darkMode,
  onOpenAITutor
}) => {
  const [tickers, setTickers] = useState<AssetTicker[]>(INITIAL_TICKERS);
  const [selectedSymbol, setSelectedSymbol] = useState<string>("AAPL");
  const [orderSide, setOrderSide] = useState<'BUY' | 'SELL'>('BUY');
  const [orderType, setOrderType] = useState<'MARKET' | 'LIMIT' | 'STOP_LOSS'>('MARKET');
  const [quantity, setQuantity] = useState<number>(10);
  const [limitPrice, setLimitPrice] = useState<number>(182.50);
  const [stopLoss, setStopLoss] = useState<number>(175.00);
  const [takeProfit, setTakeProfit] = useState<number>(195.00);
  const [timeframe, setTimeframe] = useState<'1M' | '5M' | '1H' | '1D'>('1H');
  const [showIndicators, setShowIndicators] = useState({ sma50: true, sma200: true, rsi: true });

  const activeTicker = tickers.find(t => t.symbol === selectedSymbol) || tickers[0];

  // Micro-tick price simulation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTickers(prevTickers => {
        return prevTickers.map(t => {
          const delta = (Math.random() - 0.49) * (t.price * 0.003);
          const newPrice = Math.max(t.price + delta, 0.01);
          return {
            ...t,
            price: parseFloat(newPrice.toFixed(2)),
            change24h: parseFloat((t.change24h + (delta > 0 ? 0.02 : -0.02)).toFixed(2))
          };
        });
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // Update position current prices and unrealized P&L
  useEffect(() => {
    if (!portfolio.positions.length) return;

    const updatedPositions = portfolio.positions.map(pos => {
      const currentTicker = tickers.find(t => t.symbol === pos.symbol);
      const currPrice = currentTicker ? currentTicker.price : pos.currentPrice;
      const priceDiff = pos.side === 'BUY' ? currPrice - pos.entryPrice : pos.entryPrice - currPrice;
      const uPnl = priceDiff * pos.quantity;
      const uPnlPct = (uPnl / (pos.entryPrice * pos.quantity)) * 100;

      return {
        ...pos,
        currentPrice: currPrice,
        unrealizedPnl: parseFloat(uPnl.toFixed(2)),
        unrealizedPnlPercent: parseFloat(uPnlPct.toFixed(2))
      };
    });

    const totalUnrealized = updatedPositions.reduce((sum, p) => sum + p.unrealizedPnl, 0);
    const newTotalVal = portfolio.cashBalance + totalUnrealized;

    onUpdatePortfolio({
      ...portfolio,
      portfolioValue: parseFloat(newTotalVal.toFixed(2)),
      positions: updatedPositions
    });
  }, [tickers]);

  // Calculate R:R Ratio preview
  const calculateRR = () => {
    const risk = Math.abs(activeTicker.price - stopLoss);
    const reward = Math.abs(takeProfit - activeTicker.price);
    if (risk === 0) return 0;
    return parseFloat((reward / risk).toFixed(2));
  };

  // Execute Order
  const handlePlaceOrder = () => {
    const totalCost = activeTicker.price * quantity;

    if (orderSide === 'BUY' && totalCost > portfolio.cashBalance) {
      alert("Insufficient Virtual Cash Balance!");
      return;
    }

    // Trigger daily mission event for paper trade execution
    onMissionEvent?.('paper_trade', 1);
    if ((stopLoss && stopLoss > 0) || orderType === 'STOP_LOSS') {
      onMissionEvent?.('stop_loss_trade', 1);
    }

    if (orderType === 'MARKET') {
      // Execute instantly as position
      const newPos: Position = {
        id: `pos_${Date.now()}`,
        symbol: activeTicker.symbol,
        assetType: activeTicker.type,
        side: orderSide,
        quantity,
        entryPrice: activeTicker.price,
        currentPrice: activeTicker.price,
        stopLoss,
        takeProfit,
        unrealizedPnl: 0,
        unrealizedPnlPercent: 0,
        openedAt: new Date().toLocaleTimeString()
      };

      const newCash = portfolio.cashBalance - totalCost;
      const updatedPositions = [newPos, ...portfolio.positions];

      onUpdatePortfolio({
        ...portfolio,
        cashBalance: parseFloat(newCash.toFixed(2)),
        positions: updatedPositions,
        analytics: {
          ...portfolio.analytics,
          totalTrades: portfolio.analytics.totalTrades + 1
        }
      });
    } else {
      // Create Pending Order
      const newOrder: PaperOrder = {
        id: `ord_${Date.now()}`,
        symbol: activeTicker.symbol,
        assetType: activeTicker.type,
        orderType,
        side: orderSide,
        quantity,
        price: limitPrice,
        stopLoss,
        takeProfit,
        status: 'OPEN',
        createdAt: new Date().toLocaleTimeString()
      };

      onUpdatePortfolio({
        ...portfolio,
        orders: [newOrder, ...portfolio.orders]
      });
    }
  };

  // Close Position
  const handleClosePosition = (posId: string) => {
    const posToClose = portfolio.positions.find(p => p.id === posId);
    if (!posToClose) return;

    const realizedPnl = posToClose.unrealizedPnl;
    const returnCash = (posToClose.entryPrice * posToClose.quantity) + realizedPnl;

    const closed: ClosedTrade = {
      id: `closed_${Date.now()}`,
      symbol: posToClose.symbol,
      side: posToClose.side,
      entryPrice: posToClose.entryPrice,
      exitPrice: posToClose.currentPrice,
      quantity: posToClose.quantity,
      realizedPnl,
      realizedPnlPercent: posToClose.unrealizedPnlPercent,
      closedAt: new Date().toLocaleTimeString()
    };

    const remainingPositions = portfolio.positions.filter(p => p.id !== posId);
    const newHistory = [closed, ...portfolio.tradeHistory];

    const wins = newHistory.filter(t => t.realizedPnl > 0).length;
    const winRate = Math.round((wins / newHistory.length) * 100);

    if (realizedPnl > 0) {
      onMissionEvent?.('win_trade', 1);
    }

    onUpdatePortfolio({
      ...portfolio,
      cashBalance: parseFloat((portfolio.cashBalance + returnCash).toFixed(2)),
      positions: remainingPositions,
      tradeHistory: newHistory,
      analytics: {
        ...portfolio.analytics,
        totalPnl: parseFloat((portfolio.analytics.totalPnl + realizedPnl).toFixed(2)),
        winningTrades: wins,
        winRate
      }
    });
  };

  // Render SVG Price Chart
  const renderInteractiveChart = () => {
    const history = activeTicker.history;
    if (!history.length) return null;

    const closes = history.map(h => h.close);
    const minP = Math.min(...closes) * 0.99;
    const maxP = Math.max(...closes) * 1.01;
    const range = maxP - minP || 1;

    const svgW = 600;
    const svgH = 220;

    const getY = (price: number) => svgH - ((price - minP) / range) * (svgH - 40) - 20;

    // Line points
    const points = closes.map((c, i) => {
      const x = (i / (closes.length - 1)) * (svgW - 80) + 20;
      const y = getY(c);
      return `${x},${y}`;
    }).join(' ');

    const rsiVal = calculateRSI(closes);

    return (
      <div className="space-y-3">
        {/* Chart Header Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-black">{activeTicker.symbol}</h3>
            <span className="text-sm font-bold text-slate-400">({activeTicker.name})</span>
            <span className={`text-xs font-black px-2 py-0.5 rounded-full ${
              activeTicker.change24h >= 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
            }`}>
              {activeTicker.change24h >= 0 ? '+' : ''}{activeTicker.change24h}%
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-bold">
            {(['1M', '5M', '1H', '1D'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-2.5 py-1 rounded-lg transition-colors ${
                  timeframe === tf
                    ? 'bg-emerald-500 text-white'
                    : darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        {/* SVG Chart */}
        <div className="p-4 rounded-3xl bg-slate-950 border border-slate-800 text-white relative shadow-inner">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span>LIVE FEED: <strong className="text-emerald-400">${activeTicker.price.toFixed(2)}</strong></span>
            <span>RSI(14): <strong className={rsiVal > 70 ? 'text-rose-400' : rsiVal < 30 ? 'text-emerald-400' : 'text-amber-400'}>{rsiVal}</strong></span>
          </div>

          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-52 overflow-visible">
            {/* Grid */}
            <line x1="0" y1={svgH / 2} x2={svgW} y2={svgH / 2} stroke="#334155" strokeDasharray="4 4" />

            {/* Price Line */}
            <polyline fill="none" stroke="#10B981" strokeWidth="3" points={points} />

            {/* Price dots */}
            {closes.map((c, i) => {
              const x = (i / (closes.length - 1)) * (svgW - 80) + 20;
              const y = getY(c);
              return <circle key={i} cx={x} cy={y} r="4" fill="#10B981" />;
            })}
          </svg>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto pb-24 pt-4 px-4 space-y-8 animate-fade-in">
      {/* Portfolio Overview Banner */}
      <div className={`p-6 rounded-3xl border shadow-md grid grid-cols-1 md:grid-cols-4 gap-4 ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">TOTAL PORTFOLIO VALUE</span>
          <span className="text-2xl font-black text-emerald-500">${portfolio.portfolioValue.toLocaleString()}</span>
        </div>
        <div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">VIRTUAL CASH BALANCE</span>
          <span className="text-2xl font-black dark:text-white">${portfolio.cashBalance.toLocaleString()}</span>
        </div>
        <div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">REALIZED P&L</span>
          <span className={`text-2xl font-black ${portfolio.analytics.totalPnl >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
            {portfolio.analytics.totalPnl >= 0 ? '+' : ''}${portfolio.analytics.totalPnl.toLocaleString()}
          </span>
        </div>
        <div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">WIN RATE %</span>
          <span className="text-2xl font-black text-amber-500">{portfolio.analytics.winRate}%</span>
        </div>
      </div>

      {/* Main Trading Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Asset Selector & Interactive Chart */}
        <div className="lg:col-span-2 space-y-6">
          {/* Asset Ticker Selector Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {tickers.map((t) => (
              <button
                key={t.symbol}
                onClick={() => setSelectedSymbol(t.symbol)}
                className={`px-4 py-2.5 rounded-2xl border text-xs font-bold shrink-0 transition-all ${
                  selectedSymbol === t.symbol
                    ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/20 scale-105'
                    : darkMode
                    ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span>{t.symbol}</span>
                  <span className={t.change24h >= 0 ? 'text-emerald-300' : 'text-rose-300'}>
                    ${t.price.toFixed(2)}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Chart Display */}
          {renderInteractiveChart()}

          {/* Open Positions Table */}
          <div className={`p-6 rounded-3xl border shadow-sm space-y-4 ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h4 className="font-black text-base flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              <span>ACTIVE OPEN POSITIONS ({portfolio.positions.length})</span>
            </h4>

            {portfolio.positions.length === 0 ? (
              <p className="text-xs text-slate-400 font-medium py-4 text-center">
                No active positions. Execute a paper order on the ticket to start practicing!
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-medium">
                  <thead>
                    <tr className="border-b text-slate-400 dark:border-slate-800">
                      <th className="pb-2 font-bold">ASSET</th>
                      <th className="pb-2 font-bold">SIDE</th>
                      <th className="pb-2 font-bold">QTY</th>
                      <th className="pb-2 font-bold">ENTRY</th>
                      <th className="pb-2 font-bold">CURRENT</th>
                      <th className="pb-2 font-bold">UNREALIZED P&L</th>
                      <th className="pb-2 font-bold text-right">ACTION</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y dark:divide-slate-800">
                    {portfolio.positions.map((pos) => (
                      <tr key={pos.id} className="hover:bg-slate-500/5">
                        <td className="py-3 font-bold">{pos.symbol}</td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded font-black text-[10px] ${
                            pos.side === 'BUY' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                          }`}>
                            {pos.side}
                          </span>
                        </td>
                        <td className="py-3">{pos.quantity}</td>
                        <td className="py-3">${pos.entryPrice.toFixed(2)}</td>
                        <td className="py-3">${pos.currentPrice.toFixed(2)}</td>
                        <td className={`py-3 font-bold ${pos.unrealizedPnl >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                          {pos.unrealizedPnl >= 0 ? '+' : ''}${pos.unrealizedPnl.toFixed(2)} ({pos.unrealizedPnlPercent}%)
                        </td>
                        <td className="py-3 text-right">
                          <button
                            onClick={() => handleClosePosition(pos.id)}
                            className="px-3 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-[11px] shadow-sm"
                          >
                            CLOSE
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Col: Order Execution Ticket */}
        <div className="space-y-6">
          <div className={`p-6 rounded-3xl border shadow-xl space-y-5 ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h4 className="font-black text-base">ORDER EXECUTION TICKET</h4>
              <button
                onClick={onOpenAITutor}
                className="text-xs font-bold text-emerald-500 flex items-center gap-1 hover:underline"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask Lingo AI</span>
              </button>
            </div>

            {/* Buy / Sell Side Tabs */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800">
              <button
                onClick={() => setOrderSide('BUY')}
                className={`py-2 rounded-xl font-black text-xs transition-all ${
                  orderSide === 'BUY' ? 'bg-emerald-500 text-white shadow-md' : 'text-slate-400'
                }`}
              >
                BUY (LONG)
              </button>
              <button
                onClick={() => setOrderSide('SELL')}
                className={`py-2 rounded-xl font-black text-xs transition-all ${
                  orderSide === 'SELL' ? 'bg-rose-500 text-white shadow-md' : 'text-slate-400'
                }`}
              >
                SELL (SHORT)
              </button>
            </div>

            {/* Order Type Tabs */}
            <div className="flex gap-2 text-xs font-bold">
              {(['MARKET', 'LIMIT', 'STOP_LOSS'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setOrderType(type)}
                  className={`flex-1 py-1.5 rounded-xl border transition-colors ${
                    orderType === type
                      ? 'border-emerald-500 text-emerald-500 bg-emerald-500/10'
                      : 'border-slate-300 dark:border-slate-700 text-slate-400'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Inputs */}
            <div className="space-y-3 text-xs font-bold">
              <div>
                <label className="text-slate-400 block mb-1">QUANTITY (SHARES/UNITS)</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full p-3 rounded-2xl border dark:bg-slate-800 dark:border-slate-700 font-mono text-sm"
                />
              </div>

              {orderType !== 'MARKET' && (
                <div>
                  <label className="text-slate-400 block mb-1">LIMIT PRICE ($)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={limitPrice}
                    onChange={(e) => setLimitPrice(parseFloat(e.target.value) || activeTicker.price)}
                    className="w-full p-3 rounded-2xl border dark:bg-slate-800 dark:border-slate-700 font-mono text-sm"
                  />
                </div>
              )}

              <div>
                <label className="text-slate-400 block mb-1">STOP LOSS ($)</label>
                <input
                  type="number"
                  step="0.5"
                  value={stopLoss}
                  onChange={(e) => setStopLoss(parseFloat(e.target.value) || 0)}
                  className="w-full p-3 rounded-2xl border dark:bg-slate-800 dark:border-slate-700 font-mono text-sm"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">TAKE PROFIT ($)</label>
                <input
                  type="number"
                  step="0.5"
                  value={takeProfit}
                  onChange={(e) => setTakeProfit(parseFloat(e.target.value) || 0)}
                  className="w-full p-3 rounded-2xl border dark:bg-slate-800 dark:border-slate-700 font-mono text-sm"
                />
              </div>

              {/* R:R Ratio Badge */}
              <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 flex justify-between items-center text-xs">
                <span className="text-slate-400">ESTIMATED R:R RATIO</span>
                <span className="font-black text-amber-500">1 : {calculateRR()}</span>
              </div>
            </div>

            {/* Execute Button */}
            <button
              onClick={handlePlaceOrder}
              className={`w-full py-4 rounded-2xl text-white font-black text-sm shadow-lg transition-transform hover:scale-[1.02] ${
                orderSide === 'BUY'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 shadow-emerald-500/25'
                  : 'bg-gradient-to-r from-rose-500 to-red-600 shadow-rose-500/25'
              }`}
            >
              SUBMIT SIMULATED {orderSide} ORDER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
