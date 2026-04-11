KE_Game_Actor.prototype.addDuplicateActor = function(){
    const duplicatedSlot = this.nextAvailableActor();

    $gameMessage.add("Next slot available is: "+duplicatedSlot);
}

KE_Game_Actor.prototype.nextAvailableActor = function(){
    const actors = $dataActors;

    for(let i = 1; i <= actors.length; i++){
        if(actors[i]){
            if(actors[i].name == ""){
                return actors[i].id
            }
        }
    }
}