import { useEffect, useState } from 'react';
import { initialData, readDemo, writeDemo, type DemoData } from '@/lib/blacklist';
export function useDemo() {
 const [data,setData]=useState<DemoData>(initialData); const [ready,setReady]=useState(false); const [storageError,setStorageError]=useState('');
 useEffect(()=>{setData(readDemo());setReady(true)},[]);
 function update(next:DemoData) {try {writeDemo(next);setData(next);setStorageError('')}catch {setStorageError('Your browser could not save this change. Please allow browser storage and try again.')}}
 return {data,ready,update,storageError};
}
