import { World } from '../types';

export const WORLDS_DATA: World[] = [
  {
    id: 1,
    number: 1,
    title: "Market Foundations",
    description: "Learn what assets are, how buyers and sellers interact, and master order execution mechanics.",
    color: "#10B981", // Emerald Green
    bgGradient: "from-emerald-500 to-teal-700",
    icon: "Building2",
    lessons: [
      {
        id: 101,
        worldId: 1,
        order: 1,
        title: "1.1 What is an Asset?",
        description: "Understand Stocks, Crypto, Forex, and Commodities.",
        moduleType: "theory",
        estimatedMinutes: 3,
        xpReward: 15,
        gemReward: 5,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "Understanding Financial Assets",
            content: {
              heading: "What are Assets?",
              body: "An asset is anything of financial value that can be bought, sold, or traded in a marketplace. Assets generate potential returns through price appreciation or yield dividends.",
              visualType: "candlestick",
              lingoTip: "Think of an asset as a claim on value — stocks represent business equity, while crypto represents decentralized protocol value!"
            }
          },
          {
            stepNumber: 2,
            type: "tap_the_pair",
            title: "Match the Asset Classes",
            pairs: [
              { id: "p1", term: "Stocks (Equities)", definition: "Partial ownership shares in publicly traded companies like Apple or Tesla." },
              { id: "p2", term: "Crypto", definition: "Digital assets secured by blockchain cryptography like Bitcoin and Ethereum." },
              { id: "p3", term: "Forex (Foreign Exchange)", definition: "Global currency pairs like EUR/USD or GBP/JPY." },
              { id: "p4", term: "Commodities", definition: "Raw physical goods like Gold, Crude Oil, and Wheat." }
            ]
          },
          {
            stepNumber: 3,
            type: "true_false",
            title: "Market Knowledge Check",
            trueFalseCards: [
              {
                id: "tf1",
                scenario: "Cryptocurrency markets operate 24 hours a day, 7 days a week, unlike traditional stock exchanges.",
                isTrue: true,
                explanation: "Correct! Crypto trades around the clock, whereas stock exchanges like NYSE have fixed opening and closing hours."
              },
              {
                id: "tf2",
                scenario: "Buying a stock means you are lending money to the government.",
                isTrue: false,
                explanation: "False! Buying a stock gives you fractional ownership in a corporation. Government bonds represent loans to governments."
              }
            ]
          }
        ]
      },
      {
        id: 102,
        worldId: 1,
        order: 2,
        title: "1.2 Bid-Ask & Order Books",
        description: "Explore how buyers and sellers agree on prices in live markets.",
        moduleType: "quiz",
        estimatedMinutes: 3,
        xpReward: 15,
        gemReward: 5,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "The Order Book & Spread",
            content: {
              heading: "Bid, Ask, and the Spread",
              body: "The BID is the highest price a buyer is willing to pay. The ASK is the lowest price a seller is willing to accept. The difference between BID and ASK is called the SPREAD.",
              visualType: "orderbook",
              lingoTip: "Tight spreads mean high market liquidity and lower transaction friction!"
            }
          },
          {
            stepNumber: 2,
            type: "chart_spotting",
            title: "Identify the Bid-Ask Gap",
            chartData: {
              ticker: "AAPL",
              timeframe: "1M",
              candles: [
                { o: 180, h: 182, l: 179, c: 181.5 },
                { o: 181.5, h: 183.5, l: 181, c: 183 },
                { o: 183, h: 184, l: 182, c: 182.5 }
              ],
              annotatedLines: [
                { id: "ask", price: 183.00, label: "Ask Price ($183.00) - Sellers", color: "#EF4444" },
                { id: "bid", price: 182.80, label: "Bid Price ($182.80) - Buyers", color: "#10B981" }
              ]
            },
            question: "In the market order book above, what is the exact Bid-Ask Spread?",
            options: [
              { id: "o1", text: "$0.20 per share ($183.00 - $182.80)", correct: true },
              { id: "o2", text: "$1.50 per share", correct: false },
              { id: "o3", text: "$0.00 (They are identical)", correct: false }
            ],
            explanation: "The spread is $183.00 (Ask) - $182.80 (Bid) = $0.20 per share."
          },
          {
            stepNumber: 3,
            type: "speed_match",
            title: "30s Order Book Speed Round",
            speedMatchCards: [
              { id: "sm1", statement: "The BID is always higher than the ASK in an open market.", isBullishOrTrue: false, explanation: "False! Ask is always higher than Bid until an order matches." },
              { id: "sm2", statement: "High liquidity creates smaller, tighter bid-ask spreads.", isBullishOrTrue: true, explanation: "True! More active buyers and sellers bring the prices closer together." },
              { id: "sm3", statement: "Market makers earn money by capturing the bid-ask spread.", isBullishOrTrue: true, explanation: "True! They buy at the bid and sell at the ask continuously." }
            ]
          }
        ]
      },
      {
        id: 103,
        worldId: 1,
        order: 3,
        title: "1.3 Market vs Limit Orders",
        description: "Master instant execution versus price-conditional orders.",
        moduleType: "simulator",
        estimatedMinutes: 3,
        xpReward: 20,
        gemReward: 10,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "Choosing Your Order Type",
            content: {
              heading: "Market Orders vs Limit Orders",
              body: "A MARKET order fills instantly at the current best available price. A LIMIT order sets a specific maximum price you are willing to buy at (or minimum price to sell at), waiting until the market hits your target.",
              visualType: "chart",
              lingoTip: "Use Limit Orders to avoid unexpected price slippage during fast market volatility!"
            }
          },
          {
            stepNumber: 2,
            type: "order_simulator",
            title: "Practice Placing a Limit Order",
            targetParameters: {
              ticker: "NVDA",
              currentPrice: 125.00,
              action: "BUY",
              orderType: "LIMIT",
              targetLimitPrice: 120.00,
              targetStopLoss: 115.00,
              instruction: "NVIDIA is currently trading at $125.00. Set a Limit Buy Order at $120.00 with a Stop-Loss at $115.00."
            }
          },
          {
            stepNumber: 3,
            type: "formula_builder",
            title: "Build the Order Rule",
            formula: {
              sentenceTokens: ["A", "[ORDER_TYPE]", "guarantees execution speed, while a", "[ORDER_LIMIT]", "guarantees price control."],
              slots: [
                { slotIndex: 1, correctToken: "Market Order" },
                { slotIndex: 3, correctToken: "Limit Order" }
              ],
              tokenOptions: ["Market Order", "Limit Order", "Stop Order", "Trailing Stop"]
            }
          }
        ]
      },
      {
        id: 104,
        worldId: 1,
        order: 4,
        title: "Checkpoint 1: Junior Trader Exam",
        description: "Test your mastery of market foundations and earn your first badge!",
        moduleType: "checkpoint",
        estimatedMinutes: 4,
        xpReward: 35,
        gemReward: 25,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "tap_the_pair",
            title: "Checkpoint Matching Challenge",
            pairs: [
              { id: "cp1", term: "Market Order", definition: "Executes immediately at the best current available market price." },
              { id: "cp2", term: "Limit Order", definition: "Executes only when price reaches or beats your specified target level." },
              { id: "cp3", term: "Spread", definition: "The difference between the highest Bid and lowest Ask price." }
            ]
          },
          {
            stepNumber: 2,
            type: "order_simulator",
            title: "Exam Sandbox Challenge",
            targetParameters: {
              ticker: "TSLA",
              currentPrice: 240.00,
              action: "BUY",
              orderType: "LIMIT",
              targetLimitPrice: 235.00,
              targetStopLoss: 228.00,
              instruction: "Tesla is trading at $240.00. Set up a Limit Buy Order at $235.00 with a protective Stop-Loss at $228.00."
            }
          },
          {
            stepNumber: 3,
            type: "true_false",
            title: "Final Checkpoint Challenge",
            trueFalseCards: [
              { id: "cptf1", scenario: "If you place a Limit Buy order at $100 for a stock trading at $105, your order will fill instantly.", isTrue: false, explanation: "Correct! Your order sits in the order book waiting for price to drop to $100." }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 2,
    number: 2,
    title: "Candlestick Mechanics & Price Action",
    description: "Read market sentiment through candlestick bodies, wicks, and high-probability patterns.",
    color: "#3B82F6", // Electric Blue
    bgGradient: "from-blue-500 to-indigo-700",
    icon: "BarChart3",
    lessons: [
      {
        id: 201,
        worldId: 2,
        order: 1,
        title: "2.1 Anatomy of a Candlestick",
        description: "Deconstruct Open, High, Low, and Close price action.",
        moduleType: "theory",
        estimatedMinutes: 3,
        xpReward: 15,
        gemReward: 5,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "The OHLC Candlestick Anatomy",
            content: {
              heading: "Open, High, Low, Close",
              body: "Every candlestick tells a story of the battle between Bulls (buyers) and Bears (sellers) over a timeframe. Green candles close HIGHER than they opened. Red candles close LOWER than they opened. The thin lines above and below are called Wicks or Shadows.",
              visualType: "candlestick",
              lingoTip: "Long wicks indicate rejection of price levels by aggressive opposing traders!"
            }
          },
          {
            stepNumber: 2,
            type: "candlestick_builder",
            title: "Construct a Bullish Candle",
            candleTarget: {
              targetType: "hammer",
              instruction: "Adjust the Open, High, Low, and Close parameters to create a Bullish Candle where Close > Open.",
              hint: "Set Close significantly higher than Open, with High at or above Close.",
              expectedPatternName: "Bullish Green Candle"
            }
          },
          {
            stepNumber: 3,
            type: "tap_the_pair",
            title: "Match Candlestick Elements",
            pairs: [
              { id: "cp1", term: "Real Body", definition: "The filled box section between the Open and Close prices." },
              { id: "cp2", term: "Upper Wick (Shadow)", definition: "The line pointing to the highest price reached during the timeframe." },
              { id: "cp3", term: "Lower Wick (Shadow)", definition: "The line pointing to the lowest price reached during the timeframe." }
            ]
          }
        ]
      },
      {
        id: 202,
        worldId: 2,
        order: 2,
        title: "2.2 Single Candle Patterns",
        description: "Identify Hammers, Shooting Stars, and Doji candles.",
        moduleType: "quiz",
        estimatedMinutes: 3,
        xpReward: 15,
        gemReward: 5,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "Reversal Candle Patterns",
            content: {
              heading: "Hammers & Shooting Stars",
              body: "A HAMMER forms after a downtrend with a long lower wick — showing buyers stepped in to push price back up. A SHOOTING STAR forms after an uptrend with a long upper wick — showing sellers rejected higher prices.",
              visualType: "candlestick",
              lingoTip: "A Doji occurs when Open and Close are almost identical, signaling market indecision!"
            }
          },
          {
            stepNumber: 2,
            type: "candlestick_builder",
            title: "Build a Bullish Hammer",
            candleTarget: {
              targetType: "pin_bar",
              instruction: "Drag the sliders to build a classic Hammer Pin Bar: Long lower wick, small body near the top of the candle range.",
              hint: "Make Low very small (e.g. 100), Open/Close high (e.g. 145/148), and High 150.",
              expectedPatternName: "Hammer Pin Bar"
            }
          },
          {
            stepNumber: 3,
            type: "chart_spotting",
            title: "Spot the Reversal Candle",
            chartData: {
              ticker: "BTC/USD",
              timeframe: "1H",
              candles: [
                { o: 65000, h: 65200, l: 63000, c: 63200 }, // red
                { o: 63200, h: 63400, l: 61000, c: 61200 }, // red
                { o: 61200, h: 63500, l: 59500, c: 63400, label: "Hammer" }, // hammer
                { o: 63400, h: 65500, l: 63300, c: 65200 } // green expansion
              ],
              annotatedLines: [
                { id: "hammer_line", price: 59500, label: "Long Lower Rejection Wick ($59,500)", color: "#22C55E" }
              ]
            },
            question: "What candlestick pattern formed at $59,500 to trigger the upward reversal?",
            options: [
              { id: "opt1", text: "Bullish Hammer / Pin Bar", correct: true },
              { id: "opt2", text: "Bearish Shooting Star", correct: false },
              { id: "opt3", text: "Neutral Doji", correct: false }
            ],
            explanation: "The long lower wick down to $59,500 shows sellers pushed price down, but buyers aggressively bought the dip and closed near the high, forming a Bullish Hammer!"
          }
        ]
      },
      {
        id: 203,
        worldId: 2,
        order: 3,
        title: "2.3 Continuation vs Reversals",
        description: "Spot Engulfing candles, Morning Stars, and Bull Flags.",
        moduleType: "simulator",
        estimatedMinutes: 3,
        xpReward: 20,
        gemReward: 10,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "Multi-Candle Structures",
            content: {
              heading: "Engulfing Patterns & Flags",
              body: "A Bullish Engulfing pattern occurs when a large green candle's body completely covers the body of the preceding red candle. A Bull Flag is a brief consolidation pause before a trend continues upward.",
              visualType: "chart",
              lingoTip: "Context is key! Always confirm candlestick patterns at key Support or Resistance levels."
            }
          },
          {
            stepNumber: 2,
            type: "speed_match",
            title: "Pattern Recognition Speed Round",
            speedMatchCards: [
              { id: "p1", statement: "Bullish Engulfing candle completely covers the previous red candle.", isBullishOrTrue: true, explanation: "True! It signifies aggressive buyers swamping previous sellers." },
              { id: "p2", statement: "A Shooting Star at resistance suggests prices are likely to surge higher.", isBullishOrTrue: false, explanation: "False! A Shooting Star signals selling rejection and downside risk." },
              { id: "p3", statement: "Higher Highs and Higher Lows define a Bullish Uptrend.", isBullishOrTrue: true, explanation: "True! That is the core definition of an uptrend." }
            ]
          },
          {
            stepNumber: 3,
            type: "true_false",
            title: "Market Trend Check",
            trueFalseCards: [
              { id: "tf1", scenario: "A Doji candle guarantees that the price will immediately reverse.", isTrue: false, explanation: "False! A Doji shows indecision, requiring a confirmation candle to verify direction." }
            ]
          }
        ]
      },
      {
        id: 204,
        worldId: 2,
        order: 4,
        title: "Checkpoint 2: Chart Reader Badge",
        description: "Prove your ability to analyze price action and earn the Chart Reader Badge!",
        moduleType: "checkpoint",
        estimatedMinutes: 4,
        xpReward: 40,
        gemReward: 30,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "candlestick_builder",
            title: "Construct a Bearish Reversal",
            candleTarget: {
              targetType: "bearish_engulfing",
              instruction: "Build a Shooting Star candle: Long upper wick, small body near the bottom.",
              hint: "Set High very high (e.g. 200), Open/Close low (e.g. 152/150), and Low 148.",
              expectedPatternName: "Shooting Star Pin Bar"
            }
          },
          {
            stepNumber: 2,
            type: "tap_the_pair",
            title: "Match Candlestick Patterns",
            pairs: [
              { id: "cp1", term: "Hammer", definition: "Bullish reversal candle with a long lower wick after a downtrend." },
              { id: "cp2", term: "Shooting Star", definition: "Bearish reversal candle with a long upper wick after an uptrend." },
              { id: "cp3", term: "Doji", definition: "Candle with virtually equal Open and Close price, signaling indecision." }
            ]
          },
          {
            stepNumber: 3,
            type: "chart_spotting",
            title: "Exam Chart Analysis",
            chartData: {
              ticker: "ETH/USD",
              timeframe: "4H",
              candles: [
                { o: 3200, h: 3220, l: 3100, c: 3120 },
                { o: 3120, h: 3350, l: 3110, c: 3340 } // engulfing
              ]
            },
            question: "The second green 4H candle completely covers the red candle body. What is this pattern?",
            options: [
              { id: "o1", text: "Bullish Engulfing Pattern", correct: true },
              { id: "o2", text: "Head and Shoulders", correct: false },
              { id: "o3", text: "Bearish Pin Bar", correct: false }
            ],
            explanation: "The second candle's body engulfs the previous candle, signaling strong bullish momentum!"
          }
        ]
      }
    ]
  },
  {
    id: 3,
    number: 3,
    title: "Technical Analysis & Indicators",
    description: "Master Support/Resistance zones, Trendlines, Moving Averages, RSI, and MACD.",
    color: "#8B5CF6", // Royal Purple
    bgGradient: "from-purple-600 to-indigo-800",
    icon: "TrendingUp",
    lessons: [
      {
        id: 301,
        worldId: 3,
        order: 1,
        title: "3.1 Support & Resistance Zones",
        description: "Locate psychological price floors and ceilings.",
        moduleType: "theory",
        estimatedMinutes: 3,
        xpReward: 15,
        gemReward: 5,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "Floors & Ceilings of Price",
            content: {
              heading: "Support vs Resistance",
              body: "SUPPORT is a price level where demand (buyers) is strong enough to prevent price from falling further. RESISTANCE is a price level where supply (sellers) is strong enough to prevent price from rising further.",
              visualType: "chart",
              lingoTip: "Once a Resistance level is broken decisively, it frequently flips to become new Support!"
            }
          },
          {
            stepNumber: 2,
            type: "chart_spotting",
            title: "Locate the Support Floor",
            chartData: {
              ticker: "BTCUSDT",
              timeframe: "1H",
              candles: [
                { o: 60000, h: 62500, l: 59800, c: 61000 },
                { o: 61000, h: 62400, l: 59850, c: 62000 },
                { o: 62000, h: 62600, l: 59800, c: 61500 }
              ],
              annotatedLines: [
                { id: "res", price: 62500, label: "Resistance Ceiling ($62,500)", color: "#EF4444" },
                { id: "sup", price: 59800, label: "Support Floor ($59,800)", color: "#10B981" }
              ]
            },
            question: "On this BTC chart, price has bounced off $59,800 three consecutive times. What is $59,800?",
            options: [
              { id: "o1", text: "Major Support Level", correct: true },
              { id: "o2", text: "Resistance Ceiling", correct: false },
              { id: "o3", text: "Market Liquidation Price", correct: false }
            ],
            explanation: "Because buyers repeatedly stepped in at $59,800 to absorb selling pressure and bounce price up, $59,800 is established Support."
          },
          {
            stepNumber: 3,
            type: "tap_the_pair",
            title: "Match Key TA Principles",
            pairs: [
              { id: "p1", term: "Support", definition: "Price floor where buyer demand absorbs selling pressure." },
              { id: "p2", term: "Resistance", definition: "Price ceiling where seller supply overcomes buying interest." },
              { id: "p3", term: "Breakout", definition: "Decisive price move pushing through an established S/R zone." }
            ]
          }
        ]
      },
      {
        id: 302,
        worldId: 3,
        order: 2,
        title: "3.2 Moving Averages (SMA & EMA)",
        description: "Smooth price noise and identify Golden Crosses.",
        moduleType: "quiz",
        estimatedMinutes: 3,
        xpReward: 15,
        gemReward: 5,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "SMA vs EMA & Crossovers",
            content: {
              heading: "The Golden Cross & Death Cross",
              body: "Simple Moving Average (SMA) averages prices over a set period (e.g. 50-day or 200-day). Exponential Moving Average (EMA) places higher weight on recent data. When the 50-period MA crosses ABOVE the 200-period MA, it creates a powerful bullish signal called a GOLDEN CROSS.",
              visualType: "chart",
              lingoTip: "Moving Averages act as dynamic support and resistance during strong trends!"
            }
          },
          {
            stepNumber: 2,
            type: "chart_spotting",
            title: "Spot the Golden Cross Signal",
            chartData: {
              ticker: "SPY",
              timeframe: "1D",
              candles: [
                { o: 480, h: 485, l: 478, c: 484 },
                { o: 484, h: 495, l: 482, c: 492 },
                { o: 492, h: 505, l: 490, c: 502 }
              ],
              annotatedLines: [
                { id: "sma50", price: 490, label: "50-day EMA (Crossed Above)", color: "#22C55E" },
                { id: "sma200", price: 482, label: "200-day SMA", color: "#F59E0B" }
              ]
            },
            question: "When a short-term moving average crosses ABOVE a long-term moving average, what signal is formed?",
            options: [
              { id: "o1", text: "Golden Cross (Bullish Signal)", correct: true },
              { id: "o2", text: "Death Cross (Bearish Signal)", correct: false },
              { id: "o3", text: "RSI Divergence", correct: false }
            ],
            explanation: "The 50-day crossing above the 200-day MA is a classic Golden Cross, indicating strengthening upward momentum!"
          },
          {
            stepNumber: 3,
            type: "formula_builder",
            title: "Build the Cross Rule",
            formula: {
              sentenceTokens: ["A", "[GOLDEN_CROSS]", "occurs when the 50 MA crosses above the 200 MA, whereas a", "[DEATH_CROSS]", "occurs when it crosses below."],
              slots: [
                { slotIndex: 1, correctToken: "Golden Cross" },
                { slotIndex: 3, correctToken: "Death Cross" }
              ],
              tokenOptions: ["Golden Cross", "Death Cross", "MACD Divergence", "RSI Overbought"]
            }
          }
        ]
      },
      {
        id: 303,
        worldId: 3,
        order: 3,
        title: "3.3 RSI & MACD Oscillators",
        description: "Detect overbought, oversold, and momentum shifts.",
        moduleType: "simulator",
        estimatedMinutes: 3,
        xpReward: 20,
        gemReward: 10,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "Relative Strength Index (RSI)",
            content: {
              heading: "RSI Bounds: 30 and 70",
              body: "The Relative Strength Index (RSI) measures speed and change of price moves on a scale from 0 to 100. RSI > 70 indicates OVERBOUGHT conditions (risk of pullback). RSI < 30 indicates OVERSOLD conditions (potential bargain bounce).",
              visualType: "chart",
              lingoTip: "Divergence occurs when price makes a higher high, but RSI makes a lower high — warning of momentum exhaustion!"
            }
          },
          {
            stepNumber: 2,
            type: "speed_match",
            title: "Oscillator Rapid Fire",
            speedMatchCards: [
              { id: "sm1", statement: "An RSI reading above 70 suggests the asset is in Overbought territory.", isBullishOrTrue: true, explanation: "True! It signals extended upward price movement." },
              { id: "sm2", statement: "An RSI reading below 30 indicates the asset is Overbought.", isBullishOrTrue: false, explanation: "False! RSI below 30 means Oversold, which can precede a bounce." },
              { id: "sm3", statement: "MACD histogram crossing above zero indicates bullish momentum.", isBullishOrTrue: true, explanation: "True! Positive MACD histogram shows buying strength." }
            ]
          },
          {
            stepNumber: 3,
            type: "true_false",
            title: "RSI Strategy Check",
            trueFalseCards: [
              { id: "tf1", scenario: "You should blindly buy any asset the instant RSI drops below 30.", isTrue: false, explanation: "False! In strong downtrends, RSI can remain oversold (<30) for extended periods. Always wait for price confirmation!" }
            ]
          }
        ]
      },
      {
        id: 304,
        worldId: 3,
        order: 4,
        title: "Checkpoint 3: Technical Analyst Certification",
        description: "Earn your Technical Analyst Certification by passing the indicator challenge!",
        moduleType: "checkpoint",
        estimatedMinutes: 4,
        xpReward: 45,
        gemReward: 35,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "tap_the_pair",
            title: "Indicator Match Challenge",
            pairs: [
              { id: "p1", term: "RSI < 30", definition: "Oversold territory indicating potential buying bounce." },
              { id: "p2", term: "RSI > 70", definition: "Overbought territory indicating potential downside pullbacks." },
              { id: "p3", term: "Golden Cross", definition: "50 MA crossing above 200 MA, signaling long-term bull trend." }
            ]
          },
          {
            stepNumber: 2,
            type: "chart_spotting",
            title: "Certification Chart Analysis",
            chartData: {
              ticker: "SOL/USD",
              timeframe: "1D",
              candles: [
                { o: 120, h: 125, l: 118, c: 122 },
                { o: 122, h: 140, l: 120, c: 138 }
              ],
              annotatedLines: [
                { id: "sup", price: 118, label: "Major Support Zone ($118)", color: "#10B981" }
              ]
            },
            question: "SOL bounced perfectly off $118 Support with RSI at 28 (Oversold). What strategy does this align with?",
            options: [
              { id: "o1", text: "Confluence Buy Setup (Support + Oversold RSI)", correct: true },
              { id: "o2", text: "Panic Short Sale", correct: false },
              { id: "o3", text: "Death Cross Confirmation", correct: false }
            ],
            explanation: "Combining Support bounce with Oversold RSI (<30) gives high-probability trade confluence!"
          },
          {
            stepNumber: 3,
            type: "formula_builder",
            title: "Final Certification Rule",
            formula: {
              sentenceTokens: ["Always look for", "[CONFLUENCE]", "where multiple indicators confirm the same entry direction."],
              slots: [
                { slotIndex: 1, correctToken: "Confluence" }
              ],
              tokenOptions: ["Confluence", "Slippage", "Leverage", "Margin Call"]
            }
          }
        ]
      }
    ]
  },
  {
    id: 4,
    number: 4,
    title: "Risk Management & Trading Psychology",
    description: "Protect capital, master Position Sizing, 1:2 Risk-Reward math, and defeat FOMO.",
    color: "#EF4444", // Crimson Red
    bgGradient: "from-rose-600 to-red-800",
    icon: "ShieldAlert",
    lessons: [
      {
        id: 401,
        worldId: 4,
        order: 1,
        title: "4.1 Position Sizing & 1% Rule",
        description: "Calculate max risk per trade to survive any loss streak.",
        moduleType: "theory",
        estimatedMinutes: 3,
        xpReward: 15,
        gemReward: 5,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "The Golden 1% Risk Rule",
            content: {
              heading: "Never Risk More Than 1-2% Per Trade",
              body: "Professional traders prioritize capital preservation above profits. By risking only 1% of your total portfolio on any single trade, you can endure a losing streak of 10 consecutive trades and still retain 90%+ of your account!",
              visualType: "risk",
              lingoTip: "Risk per trade = (Account Balance) × 0.01. On a $100,000 account, max loss allowed is $1,000!"
            }
          },
          {
            stepNumber: 2,
            type: "formula_builder",
            title: "Calculate Max Dollars at Risk",
            formula: {
              sentenceTokens: ["On a $100,000 portfolio, risking 1% means your maximum allowed Stop-Loss loss is", "[RISK_DOLLARS]", "."],
              slots: [
                { slotIndex: 1, correctToken: "$1,000" }
              ],
              tokenOptions: ["$1,000", "$10,000", "$500", "$5,000"]
            }
          },
          {
            stepNumber: 3,
            type: "tap_the_pair",
            title: "Match Risk Concepts",
            pairs: [
              { id: "p1", term: "1% Risk Rule", definition: "Restricting potential trade loss to 1% of total portfolio value." },
              { id: "p2", term: "Position Size", definition: "The total dollar amount or quantity of asset units purchased." },
              { id: "p3", term: "Stop-Loss", definition: "An automatic trigger closing a losing trade at a pre-set price floor." }
            ]
          }
        ]
      },
      {
        id: 402,
        worldId: 4,
        order: 2,
        title: "4.2 Stop-Loss & Take-Profit Math",
        description: "Automate exit strategies before entering any position.",
        moduleType: "simulator",
        estimatedMinutes: 3,
        xpReward: 20,
        gemReward: 10,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "Setting Mechanical Exits",
            content: {
              heading: "Stop-Loss and Take-Profit",
              body: "A STOP-LOSS (SL) automatically exits your position if price drops to your maximum loss threshold. A TAKE-PROFIT (TP) automatically locks in gains when price reaches your target profit ceiling.",
              visualType: "chart",
              lingoTip: "Never move your Stop-Loss further away during an active trade out of emotional hope!"
            }
          },
          {
            stepNumber: 2,
            type: "order_simulator",
            title: "Setup Protective SL and TP",
            targetParameters: {
              ticker: "AAPL",
              currentPrice: 170.00,
              action: "BUY",
              orderType: "LIMIT",
              targetLimitPrice: 170.00,
              targetStopLoss: 166.00,
              targetTakeProfit: 178.00,
              instruction: "AAPL is testing Support at $170.00. Set a Limit Buy at $170.00, Stop-Loss at $166.00 ($4 risk), and Take-Profit at $178.00 ($8 gain)."
            }
          },
          {
            stepNumber: 3,
            type: "true_false",
            title: "Stop-Loss Discipline",
            trueFalseCards: [
              { id: "tf1", scenario: "Removing your Stop-Loss during a market drop is a recommended way to recover losses.", isTrue: false, explanation: "False! Removing stop-losses is the #1 cause of catastrophic account blowouts." }
            ]
          }
        ]
      },
      {
        id: 403,
        worldId: 4,
        order: 3,
        title: "4.3 Risk-to-Reward Ratios (1:2 Rule)",
        description: "Win with a 40% win rate by utilizing positive expectancy.",
        moduleType: "quiz",
        estimatedMinutes: 3,
        xpReward: 20,
        gemReward: 10,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "The Math of Asymmetric Reward",
            content: {
              heading: "Why 1:2 Risk-to-Reward Wins",
              body: "If you risk $100 to make $200 (a 1:2 Risk-to-Reward ratio), you only need to win 35% to 40% of your trades to be highly profitable overall! Math trumps emotion.",
              visualType: "risk",
              lingoTip: "R:R Ratio = (Target Price - Entry Price) / (Entry Price - Stop Loss Price)."
            }
          },
          {
            stepNumber: 2,
            type: "formula_builder",
            title: "Build the R:R Formula",
            formula: {
              sentenceTokens: ["To calculate Risk-to-Reward ratio, divide your potential", "[PROFIT_TARGET]", "by your intended", "[STOP_LOSS]", "."],
              slots: [
                { slotIndex: 1, correctToken: "Potential Profit" },
                { slotIndex: 3, correctToken: "Risk Amount" }
              ],
              tokenOptions: ["Potential Profit", "Risk Amount", "Account Leverage", "Transaction Fee"]
            }
          },
          {
            stepNumber: 3,
            type: "speed_match",
            title: "R:R Strategy Speed Round",
            speedMatchCards: [
              { id: "sm1", statement: "With a 1:3 R:R ratio, winning 4 out of 10 trades makes you profitable.", isBullishOrTrue: true, explanation: "True! Win 4 × $300 = $1,200 gain. Lose 6 × $100 = $600 loss. Net profit = +$600!" },
              { id: "sm2", statement: "Risks of $500 for a profit target of $100 represents a healthy 1:5 ratio.", isBullishOrTrue: false, explanation: "False! That is a negative 5:1 ratio (risking 5x to make 1x), which leads to account destruction." }
            ]
          }
        ]
      },
      {
        id: 404,
        worldId: 4,
        order: 4,
        title: "Checkpoint 4: Risk Guardian Exam",
        description: "Pass the Risk Guardian Exam to protect your paper trading portfolio!",
        moduleType: "checkpoint",
        estimatedMinutes: 4,
        xpReward: 50,
        gemReward: 40,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "order_simulator",
            title: "Guardian Sandbox Execution",
            targetParameters: {
              ticker: "AMZN",
              currentPrice: 180.00,
              action: "BUY",
              orderType: "LIMIT",
              targetLimitPrice: 180.00,
              targetStopLoss: 175.00,
              targetTakeProfit: 190.00,
              instruction: "Place a 1:2 R:R trade on AMZN at $180.00. Set Stop-Loss at $175.00 ($5 risk) and Take-Profit at $190.00 ($10 reward)."
            }
          },
          {
            stepNumber: 2,
            type: "speed_match",
            title: "Psychology & FOMO Check",
            speedMatchCards: [
              { id: "p1", statement: "FOMO (Fear Of Missing Out) leads to buying assets after parabolic price spikes.", isBullishOrTrue: true, explanation: "True! Emotional chasing usually leads to buying near the top." },
              { id: "p2", statement: "Revenge trading after a loss helps you quickly get your money back.", isBullishOrTrue: false, explanation: "False! Revenge trading causes over-leveraged, emotional trading and deeper drawdowns." }
            ]
          },
          {
            stepNumber: 3,
            type: "tap_the_pair",
            title: "Final Guardian Rules",
            pairs: [
              { id: "g1", term: "1:2 Ratio", definition: "Aiming for double the potential profit compared to maximum dollar risk." },
              { id: "g2", term: "1% Rule", definition: "Restricting total loss per trade to 1% of entire portfolio." },
              { id: "g3", term: "FOMO", definition: "Irrational emotional urge to buy an asset during late-stage hype spikes." }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 5,
    number: 5,
    title: "Advanced Instruments & Macroeconomics",
    description: "Navigate Leverage, Options (Calls/Puts), Central Banks, and Macro interest rates.",
    color: "#F59E0B", // Amber Gold
    bgGradient: "from-amber-500 to-orange-700",
    icon: "Crown",
    lessons: [
      {
        id: 501,
        worldId: 5,
        order: 1,
        title: "5.1 Margin, Leverage & Liquidation",
        description: "Understand borrowed capital power and liquidation risks.",
        moduleType: "theory",
        estimatedMinutes: 3,
        xpReward: 20,
        gemReward: 10,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "The Double-Edged Sword of Leverage",
            content: {
              heading: "Margin & Liquidation",
              body: "Leverage allows you to trade with borrowed capital. 10x leverage means a 1% price increase yields a 10% profit — BUT a 10% drop results in total 100% loss (LIQUIDATION) where the broker closes your trade.",
              visualType: "risk",
              lingoTip: "High leverage turns small market moves into extreme account volatility. Respect margin calls!"
            }
          },
          {
            stepNumber: 2,
            type: "formula_builder",
            title: "Calculate Liquidation Threshold",
            formula: {
              sentenceTokens: ["With 10x leverage, a adverse price movement of", "[DROP_PERCENT]", "% will trigger account liquidation."],
              slots: [
                { slotIndex: 1, correctToken: "10" }
              ],
              tokenOptions: ["10", "50", "2", "100"]
            }
          },
          {
            stepNumber: 3,
            type: "true_false",
            title: "Leverage Safety Check",
            trueFalseCards: [
              { id: "tf1", scenario: "High leverage is recommended for inexperienced retail traders.", isTrue: false, explanation: "False! High leverage drastically amplifies risk and speeds up account blowouts." }
            ]
          }
        ]
      },
      {
        id: 502,
        worldId: 5,
        order: 2,
        title: "5.2 Intro to Options (Calls & Puts)",
        description: "Master Call options for upside and Put options for downside hedging.",
        moduleType: "quiz",
        estimatedMinutes: 3,
        xpReward: 20,
        gemReward: 10,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "Options Contracts Essentials",
            content: {
              heading: "Calls vs Puts",
              body: "An OPTION gives you the right (not obligation) to buy or sell an asset at a set Strike Price before Expiration. A CALL option bets price will RISE. A PUT option bets price will FALL.",
              visualType: "chart",
              lingoTip: "Options contracts control 100 shares of underlying stock per contract!"
            }
          },
          {
            stepNumber: 2,
            type: "tap_the_pair",
            title: "Match Options Terminology",
            pairs: [
              { id: "op1", term: "Call Option", definition: "Gives the right to BUY 100 shares at the Strike Price (Bullish)." },
              { id: "op2", term: "Put Option", definition: "Gives the right to SELL 100 shares at the Strike Price (Bearish/Hedge)." },
              { id: "op3", term: "Strike Price", definition: "The fixed price at which the option contract can be executed." },
              { id: "op4", term: "Premium", definition: "The cash price paid to purchase an option contract." }
            ]
          },
          {
            stepNumber: 3,
            type: "speed_match",
            title: "Options Direction Speed Round",
            speedMatchCards: [
              { id: "sm1", statement: "Buying a Call Option gains value when the underlying stock surges upward.", isBullishOrTrue: true, explanation: "True! Calls gain value when market price rises above strike." },
              { id: "sm2", statement: "Buying a Put Option gains value when the underlying stock drops.", isBullishOrTrue: true, explanation: "True! Puts act as insurance or bearish bets against price drops." }
            ]
          }
        ]
      },
      {
        id: 503,
        worldId: 5,
        order: 3,
        title: "5.3 Macroeconomics & Central Banks",
        description: "Understand Fed interest rate decisions, inflation, and liquidity cycles.",
        moduleType: "theory",
        estimatedMinutes: 3,
        xpReward: 20,
        gemReward: 10,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "theory_card",
            title: "Central Banks & Interest Rates",
            content: {
              heading: "The Federal Reserve & Liquidity",
              body: "Central banks (like the US Federal Reserve) control interest rates. High interest rates fight inflation but slow economic growth and compress asset valuations. Rate cuts inject liquidity and stimulate market rallies.",
              visualType: "macro",
              lingoTip: "Don't fight the Fed! Central bank monetary policy drives macro market trends."
            }
          },
          {
            stepNumber: 2,
            type: "true_false",
            title: "Macro Event Scenario Check",
            trueFalseCards: [
              { id: "tf1", scenario: "An unexpected sharp interest rate hike is historically bullish for growth tech stocks.", isTrue: false, explanation: "False! Higher rates increase borrowing costs and reduce future cash flow valuations, putting downward pressure on high-growth stocks." },
              { id: "tf2", scenario: "Central bank rate cuts increase money supply and often support risk asset prices.", isTrue: true, explanation: "True! Cheaper capital flows into risk assets seeking higher yield." }
            ]
          },
          {
            stepNumber: 3,
            type: "speed_match",
            title: "Macro Economic Speed Test",
            speedMatchCards: [
              { id: "sm1", statement: "Rising CPI Inflation data prompts central banks to raise interest rates.", isBullishOrTrue: true, explanation: "True! Central banks hike rates to cool down inflationary pressures." }
            ]
          }
        ]
      },
      {
        id: 504,
        worldId: 5,
        order: 4,
        title: "Mastery Checkpoint: Grand Master Trader",
        description: "Complete the ultimate exam to claim Grand Master Trader status and join the Elite League!",
        moduleType: "checkpoint",
        estimatedMinutes: 5,
        xpReward: 100,
        gemReward: 50,
        totalSteps: 3,
        steps: [
          {
            stepNumber: 1,
            type: "tap_the_pair",
            title: "Grand Master Matching Challenge",
            pairs: [
              { id: "gm1", term: "Call Option", definition: "Bullish derivative contract granting right to buy 100 shares." },
              { id: "gm2", term: "Leverage", definition: "Trading with borrowed funds to amplify return or loss potential." },
              { id: "gm3", term: "Confluence", definition: "Overlapping technical and macro signals confirming high win probability." }
            ]
          },
          {
            stepNumber: 2,
            type: "order_simulator",
            title: "Elite Trader Trade Execution",
            targetParameters: {
              ticker: "BTC/USD",
              currentPrice: 65000.00,
              action: "BUY",
              orderType: "LIMIT",
              targetLimitPrice: 64500.00,
              targetStopLoss: 63000.00,
              targetTakeProfit: 67500.00,
              instruction: "Execute a Grand Master trade on BTC/USD: Set Limit Buy at $64,500.00, Stop-Loss at $63,000.00 ($1,500 risk), and Take-Profit at $67,500.00 ($3,000 reward, 1:2 R:R)."
            }
          },
          {
            stepNumber: 3,
            type: "formula_builder",
            title: "The Trader's Creed Formula",
            formula: {
              sentenceTokens: ["Successful trading requires strict", "[RISK_MANAGEMENT]", "combined with emotional", "[DISCIPLINE]", "."],
              slots: [
                { slotIndex: 1, correctToken: "Risk Management" },
                { slotIndex: 3, correctToken: "Discipline" }
              ],
              tokenOptions: ["Risk Management", "Discipline", "Gambling", "High Leverage"]
            }
          }
        ]
      }
    ]
  }
];
