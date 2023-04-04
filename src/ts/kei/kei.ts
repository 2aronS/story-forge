import { hubURL } from "../characterCards";
import { getDatabase } from "../storage/database.svelte";

export function keiServerURLInner(){
    const db = getDatabase()
    if(db.keiServerURLInner) return db.keiServerURLInner;
    return hubURL + "/kei";
}