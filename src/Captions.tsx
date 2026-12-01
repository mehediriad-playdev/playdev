import React from 'react';
import {useT, FONT} from './lib';
import {CAPTIONS} from './captions';
import {HIDE} from './data';

const KEY = new Set(['চিঠি', 'চিঠিটা', 'চিঠিটার', 'কাগজ', 'কাগজটা', 'সাত', 'বছর', 'নুসরাত', 'নুসরাতের', 'নুসরাতকে', 'আরিফ', 'আরিফের', 'বই', 'বইটা', 'বইয়ের', 'কথা', 'কথাটা', 'লাইন', 'লাইনটা', 'অপেক্ষা', 'স্কলারশিপ', 'ভিসার', 'ফ্লাইট', 'আচার', 'ছাতা', 'বৃষ্টি', 'অসমাপ্ত', 'পৌঁছাল', 'পৌঁছায়নি', 'মার্জিনের', 'মার্জিনেই', 'পেন্সিল', 'চতুর্থবারে']);
const strip = (w: string) => w.replace(/[।,?!.…"“”]/g, '');

export const Captions: React.FC = () => {
  const t = useT();
  if (HIDE.some(([a, b]) => t >= a && t < b)) return null;
  const c = CAPTIONS.find(([s, e]) => t >= s && t < e);
  if (!c) return null;
  const f = (t - c[0]) * 30;
  const op = Math.min(1, f / 6, ((c[1] - t) * 30) / 3);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, display: 'flex', justifyContent: 'center', opacity: op, transform: `translateY(${(1 - Math.min(1, f / 6)) * 22}px)`}}>
      <div style={{background: 'rgba(34,34,34,.82)', color: '#fff', fontFamily: FONT, fontWeight: 600, fontSize: 58, padding: '6px 38px 14px', borderRadius: 44, whiteSpace: 'nowrap'}}>
        {c[2].split(' ').map((w, i) => (
          <span key={i} style={KEY.has(strip(w)) ? {color: '#FFD23F', fontWeight: 700} : undefined}>{w}{' '}</span>
        ))}
      </div>
    </div>
  );
};
