import {initializeApp} from 'firebase/app';
import {getFirestore,collection,query,orderBy,limit,onSnapshot,getDocs,addDoc,serverTimestamp} from 'firebase/firestore';
const db=getFirestore(initializeApp({projectId:'silvester-bestenliste'}));
const daten=d=>{const v=d.data({serverTimestamps:'estimate'});return{...v,t:v.t?.toMillis?.()??0}};
const lauschen=(name,feld,n,neu,fehler)=>onSnapshot(query(collection(db,name),orderBy(feld,'desc'),limit(n)),{includeMetadataChanges:true},s=>{if(!(s.empty&&s.metadata.fromCache))neu(s.docs.map(daten))},fehler);
export const hoere=(name,neu,fehler)=>lauschen(name,'p',30,neu,fehler);
export const wuensche=(neu,fehler)=>lauschen('wuensche','t',30,neu,fehler);
// Nur fremde Raketen melden, die nach dem Öffnen der Seite gestartet werden
export const himmel=(neu,fehler)=>{let bereit=false;return onSnapshot(query(collection(db,'himmel'),orderBy('t','desc'),limit(8)),{includeMetadataChanges:true},s=>{if(bereit)s.docChanges().forEach(c=>{if(c.type==='added'&&!c.doc.metadata.hasPendingWrites)neu(c.doc.data())});if(!s.metadata.fromCache)bereit=true},fehler)};
export const senden=(name,d)=>addDoc(collection(db,name),{...d,t:serverTimestamp()});
export const eintragen=(name,n,p)=>senden(name,{n,p});
export const stimmen=(neu,fehler)=>lauschen('stimmen','t',200,neu,fehler);
// Prüft, ob eine Liste gelesen werden darf
export const frei=name=>getDocs(query(collection(db,name),limit(1)));
export const prosten=(neu,fehler)=>lauschen('prost','t',200,neu,fehler);
export const tipps=(neu,fehler)=>lauschen('tipps','t',200,neu,fehler);
