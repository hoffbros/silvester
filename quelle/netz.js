import {initializeApp} from 'firebase/app';
import {getFirestore,collection,query,orderBy,limit,onSnapshot,addDoc,serverTimestamp} from 'firebase/firestore';
const db=getFirestore(initializeApp({projectId:'silvester-bestenliste'}));
export const hoere=(name,neu,fehler)=>onSnapshot(query(collection(db,name),orderBy('p','desc'),limit(30)),{includeMetadataChanges:true},s=>{if(!(s.empty&&s.metadata.fromCache))neu(s.docs.map(d=>d.data()))},fehler);
export const eintragen=(name,n,p)=>addDoc(collection(db,name),{n,p,t:serverTimestamp()});
