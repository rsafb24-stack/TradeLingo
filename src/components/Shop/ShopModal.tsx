import React from 'react';
import { UserStats, ShopItem, MascotSkinId } from '../../types';
import { SHOP_ITEMS } from '../../data/shop';
import { ShoppingBag, Gem, Heart, ShieldCheck, Crown, Briefcase, Zap, Check, X } from 'lucide-react';
import { MascotAvatar } from '../Mascot/MascotAvatar';

interface ShopProps {
  stats: UserStats;
  onClose: () => void;
  onBuyItem: (item: ShopItem) => void;
  onEquipSkin: (skinId: MascotSkinId) => void;
  darkMode: boolean;
}

export const ShopModal: React.FC<ShopProps> = ({
  stats,
  onClose,
  onBuyItem,
  onEquipSkin,
  darkMode
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className={`w-full max-w-xl rounded-3xl border shadow-2xl overflow-hidden flex flex-col my-auto transition-colors ${
        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Header */}
        <div className="px-6 py-4 border-b dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-emerald-500" />
            <h2 className="text-xl font-black">Lingo Gem Shop</h2>
          </div>

          <div className="flex items-center gap-3">
            {/* Balance */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-500 font-black text-xs">
              <Gem className="w-4 h-4 fill-amber-400" />
              <span>{stats.gems} Gems</span>
            </div>

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 font-bold p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Shop Items List */}
        <div className="p-6 overflow-y-auto max-h-[70vh] space-y-4">
          {SHOP_ITEMS.map((item) => {
            const isSkin = item.category === 'skins';
            const isEquipped = isSkin && item.skinId === stats.activeMascotSkin;
            const isOwned = stats.ownedSkins.includes(item.skinId as MascotSkinId) || (item.id === 'streak_freeze' && stats.streakFreezeActive);
            const canAfford = stats.gems >= item.gemCost;

            return (
              <div
                key={item.id}
                className={`p-5 rounded-2xl border flex items-center justify-between gap-4 transition-all ${
                  darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Item Icon */}
                  {isSkin && item.skinId ? (
                    <MascotAvatar skin={item.skinId} size="sm" />
                  ) : (
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-2xl">
                      {item.id === 'heart_refill' ? '❤️' : item.id === 'streak_freeze' ? '🛡️' : '📚'}
                    </div>
                  )}

                  <div>
                    <h4 className="font-black text-sm">{item.name}</h4>
                    <p className="text-xs text-slate-400 font-medium max-w-xs">{item.description}</p>
                  </div>
                </div>

                {/* Buy or Equip Button */}
                <div>
                  {isSkin && isOwned ? (
                    <button
                      onClick={() => onEquipSkin(item.skinId as MascotSkinId)}
                      disabled={isEquipped}
                      className={`px-4 py-2 rounded-xl font-black text-xs transition-all ${
                        isEquipped
                          ? 'bg-emerald-500 text-white cursor-default'
                          : 'bg-slate-700 hover:bg-slate-600 text-white'
                      }`}
                    >
                      {isEquipped ? 'EQUIPPED ✓' : 'EQUIP'}
                    </button>
                  ) : (
                    <button
                      onClick={() => onBuyItem(item)}
                      disabled={!canAfford || (item.id === 'heart_refill' && stats.hearts >= stats.maxHearts)}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 disabled:opacity-40 text-slate-950 font-black text-xs shadow-md flex items-center gap-1.5 transition-transform hover:scale-105"
                    >
                      <Gem className="w-3.5 h-3.5 fill-slate-950" />
                      <span>{item.gemCost}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
