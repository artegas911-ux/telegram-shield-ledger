import {describe,it,expect} from 'vitest';
import {filterRecords,validateRecord,saveRecord,removeRecord,initialData,type BlacklistRecord} from '@/lib/blacklist';
const record:BlacklistRecord={telegram_id:'9223372036854775807',username:'test_user',full_name:'Test User',reason:'Spam',notes:'Referral links',severity:'high',added_by:'You',created_at:'2026-12-26T00:00:00Z'};
describe('Blacklist requirements',()=>{
 it('searches by ID, username and notes',()=>{expect(filterRecords([record],'9223372036854775807','all')).toEqual([record]);expect(filterRecords([record],'@TEST_USER','all')).toEqual([record]);expect(filterRecords([record],'referral','all')).toEqual([record]);expect(filterRecords([record],'unknown','all')).toEqual([])});
 it('enforces unique Telegram IDs',()=>{expect(validateRecord(record,[record])).toBe('This Telegram ID is already on the blacklist.');expect(validateRecord(record,[record],record.telegram_id)).toBeNull()});
 it('preserves bigint precision and rejects invalid IDs',()=>{expect(validateRecord(record,[])).toBeNull();expect(validateRecord({...record,telegram_id:'9223372036854775808'},[])).not.toBeNull();expect(validateRecord({...record,telegram_id:'1.5'},[])).not.toBeNull()});
 it('requires a reason',()=>{expect(validateRecord({...record,reason:' '},[])).toBe('A reason is required.')});
 it('filters by severity',()=>{expect(filterRecords([record],'','low')).toEqual([]);expect(filterRecords([record],'','high')).toEqual([record])});
 it('adds and edits a record and logs both actions',()=>{const added=saveRecord({records:[],logs:[]},record);expect(added.records).toEqual([record]);expect(added.logs[0]?.action).toBe('added');const edited=saveRecord(added,{...record,notes:'Updated'},record.telegram_id);expect(edited.records).toHaveLength(1);expect(edited.records[0]?.notes).toBe('Updated');expect(edited.logs[0]?.action).toBe('updated')});
 it('deletes only the selected record and logs removal',()=>{const data={records:[record,...initialData.records],logs:[]};const deleted=removeRecord(data,record);expect(deleted.records).toEqual(initialData.records);expect(deleted.logs[0]?.action).toBe('removed')});
});
