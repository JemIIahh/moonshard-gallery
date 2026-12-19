import { GAME_CONFIG } from '../config.js';
import { storage } from '../engine/Storage.js';

const gear = [...Object.values(GAME_CONFIG.WEAPONS), ...Object.values(GAME_CONFIG.ARMOUR)];
const selector = document.querySelector('#gear');
const action = document.querySelector('#craft');
for (const item of gear) selector.add(new Option(item.name, item.id));
const owned = id => storage.isWeaponUnlocked(id) || storage.isArmourUnlocked(id);
export function refreshForge() {
  const item = gear.find(candidate => candidate.id === selector.value);
  const materials = storage.getMaterials();
  const cost = Object.entries(item.cost || {}).filter(([, amount]) => amount > 0);
  const forged = owned(item.id);
  const atLevel = storage.getBestLevel() >= (item.minLevel || 0);
  const previous = !item.requires || owned(item.requires);
  action.disabled = !forged && (!atLevel || !previous || cost.some(([key, amount]) => materials[key] < amount));
  action.textContent = forged ? 'Equip' : 'Forge and equip';
  const worn = item.slot ? storage.getEquippedArmour()[item.slot] : storage.getEquippedWeapon();
  if (worn === item.id) { action.textContent = 'Equipped'; action.disabled = true; }
  const needs = cost.map(([key, amount]) => amount + ' ' + key).join(' · ');
  document.querySelector('#materials').textContent = (forged ? '' : 'Requires ' + needs + '. ') +
    (!atLevel ? 'Reach Endless level ' + item.minLevel + '. ' : '') +
    (!previous ? 'Forge ' + gear.find(g => g.id === item.requires)?.name + ' first. ' : '') +
    'Pack: ' + Object.entries(materials).map(([key, amount]) => amount + ' ' + key).join(' · ');
}
selector.onchange = refreshForge;
action.onclick = () => {
  const item = gear.find(candidate => candidate.id === selector.value);
  if (!owned(item.id)) {
    if (!storage.spendMaterials(item.cost || {})) return;
    if (item.slot) storage.unlockArmour(item.id); else storage.unlockWeapon(item.id);
  }
  if (item.slot) storage.equipArmour(item.id); else storage.equipWeapon(item.id);
  refreshForge();
};
