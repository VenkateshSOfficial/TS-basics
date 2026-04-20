// extends constraint

interface hasId{
    id:number;
}

class CheckId <val extends hasId>{
    item:val;

    constructor(item:val){
        this.item=item;
    }

    getItemId():number{
        return this.item.id;
    }
}