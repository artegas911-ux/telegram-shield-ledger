export type Severity = 'low' | 'medium' | 'high';
export interface BlacklistRecord { telegram_id: string; username: string; full_name: string; reason: string; notes: string; severity: Severity; added_by: string; created_at: string }
export interface ActivityLog { id: string; telegram_id: string; action: 'added' | 'updated' | 'removed'; description: string; created_at: string; actor: string }
export interface DemoData { records: BlacklistRecord[]; logs: ActivityLog[] }
const examples: [string, string, string, string, string, Severity][] = [
 ['728194053','crypto_promoter','Alex Morgan','Spam & unsolicited advertising','Repeated promotional links in general chat.','high'],
 ['619284751','night_owl42','Jordan Blake','Harassment','Multiple reports from community members.','high'],
 ['839105276','free_airdrop','Sam Taylor','Scam attempts','Shared a fraudulent airdrop link.','high'],
 ['492817063','pixel_wanderer','Casey Reed','Repeated rule violations','Ignored moderator warnings on three occasions.','medium'],
 ['751092384','trade_master99','Riley Quinn','Unsolicited advertising','Promoting external trading channels.','medium'],
 ['382619047','echo_visitor','Jamie Parker','Inappropriate content','Posted content outside community guidelines.','medium'],
 ['910473628','link_dropper','Drew Ellis','Spam & unsolicited advertising','Automated link posting across channels.','high'],
 ['567201839','quiet_storm','Avery Lane','Repeated rule violations','Off-topic messages after two warnings.','low'],
 ['204839175','bonus_hunter','Morgan Lee','Scam attempts','Impersonated a community administrator.','high'],
 ['683729104','daily_poster','Taylor Brooks','Unsolicited advertising','Posted referral codes without permission.','low'],
 ['438201756','rapid_reply','Robin Hayes','Spam & unsolicited advertising','Flooded discussion with duplicate messages.','medium'],
 ['792138460','moon_signal','Skyler Rowan','Repeated rule violations','Repeatedly derailed community discussions.','low'],
];
export const initialData: DemoData = { records: examples.map(([telegram_id,username,full_name,reason,notes,severity],i) => ({telegram_id,username,full_name,reason,notes,severity,added_by: i % 3 === 0 ? 'Alex (admin)' : 'You',created_at:`2026-12-${String(26-Math.floor(i/2)).padStart(2,'0')}T${String(14-i).padStart(2,'0')}:30:00Z`})), logs: [] };
const key = 'bl-manager-demo-v1';
export function readDemo(): DemoData { try { const raw = localStorage.getItem(key); if (raw) { const data = JSON.parse(raw) as DemoData; if(Array.isArray(data.records) && Array.isArray(data.logs)) return data; } } catch { /* Use the samples when storage is unavailable. */ } return structuredClone(initialData); }
export function writeDemo(data: DemoData) { localStorage.setItem(key, JSON.stringify(data)); }
export function filterRecords(records: BlacklistRecord[], query: string, severity: string) { const q = query.trim().toLowerCase().replace(/^@/,''); return records.filter(r => (severity === 'all' || r.severity === severity) && [r.telegram_id,r.username,r.notes,r.full_name].some(value => value.toLowerCase().includes(q))); }
export function validateRecord(record: BlacklistRecord, existing: BlacklistRecord[], originalId?: string): string | null {
 if (!/^[1-9]\d{0,18}$/.test(record.telegram_id) || BigInt(record.telegram_id) > 9223372036854775807n) return 'Enter a positive Telegram ID within the bigint range.';
 if(existing.some(r => r.telegram_id === record.telegram_id && r.telegram_id !== originalId)) return 'This Telegram ID is already on the blacklist.';
 if(!record.reason.trim()) return 'A reason is required.';
 if(!['low','medium','high'].includes(record.severity)) return 'Choose a valid severity.';
 return null;
}
export function saveRecord(data: DemoData, record: BlacklistRecord, originalId?: string): DemoData {
 const error = validateRecord(record,data.records,originalId); if(error) throw new Error(error);
 return {records: originalId ? data.records.map(r => r.telegram_id === originalId ? record : r) : [record,...data.records],logs:[{id:crypto.randomUUID(),telegram_id:record.telegram_id,action:originalId?'updated':'added',description:record.reason,created_at:new Date().toISOString(),actor:'You'},...data.logs]};
}
export function removeRecord(data: DemoData, record: BlacklistRecord): DemoData {return {records:data.records.filter(r=>r.telegram_id!==record.telegram_id),logs:[{id:crypto.randomUUID(),telegram_id:record.telegram_id,action:'removed',description:record.reason,created_at:new Date().toISOString(),actor:'You'},...data.logs]};}
export function displayDate(date: string) { return new Date(date).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric', timeZone:'UTC'}); }
