/*:
 * =============================================================================
 * Kemono Engine Core V1.0
 * =============================================================================
 * @target MZ
 *
 * @plugindesc 
 * 
 * @author CephasForge
 * 
 * @url https://cephasforge.github.io
 * 
 * @help
 * 
 * 
 * ========== REGION ID ==========
 * 201 - Ledges
 * ===============================
 * 
 */

// =============================================================================
// Battle Manager
// =============================================================================

function KE_BattleManager(){
    this.initialize(...arguments);
}

KE_BattleManager.prototype.startBattle = BattleManager.startBattle;
KE_BattleManager.prototype.startTurn = BattleManager.startTurn;
KE_BattleManager.prototype.startAction = BattleManager.startAction;

BattleManager.startAction = function(){

    const subject = this._subject;
    const action = subject ? subject.currentAction() : null;
    const item = action ? action.item() : null;

    if(subject && item && DataManager.isSkill(item)){
        alert(`${subject.name()} utilise la compétence ${item.id}`);
    }

    KE_BattleManager.prototype.startAction.call(this);
}

// =============================================================================
// Game Actor
// =============================================================================

function KE_Game_Actor(){
    this.initialize(...arguments);
}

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

// =============================================================================
// Game Battler
// =============================================================================

function KE_GameBattler(){
    this.initialize(...arguments);
}

KE_GameBattler.prototype.performActionStart = Game_Battler.prototype.performActionStart;

Game_Battler.prototype.performActionStart = function(action){
    KE_GameBattler.prototype.performActionStart.call(this, action);
}

// =============================================================================
// Game Party
// =============================================================================

const MAX_MEMBERS = 3;

Game_Party.prototype.maxBattleMembers = function() {
    return MAX_MEMBERS;
};

// =============================================================================
// Game Player 
// =============================================================================

function KE_Game_Player(){
    this.initialize(...arguments);
}

KE_Game_Player.prototype.increaseSteps = Game_Player.prototype.increaseSteps;
KE_Game_Player.prototype.moveStraight = Game_Player.prototype.moveStraight;

Game_Player.prototype.increaseSteps = function (){
    KE_Game_Player.prototype.increaseSteps.call(this);
    KE_Game_Player.prototype.customIncreaseSteps.call(this);
}

Game_Player.prototype.moveStraight = function(d){
    KE_Game_Player.prototype.moveStraight.call(this,d);

    if(!this.isMovementSucceeded()){
        KE_Game_Player.prototype.movementNotSucceeded.call();
    }
}

KE_Game_Player.prototype.customIncreaseSteps = function(){
    const currentRegionID = $gameMap.regionId($gamePlayer.x, $gamePlayer.y);

    switch (currentRegionID) {
        case 201:
            break;
        default:
            break;
    }
}

KE_Game_Player.prototype.movementNotSucceeded = function(){
    
    const playerD = $gamePlayer.direction();
    const playerX = $gamePlayer.x;
    const playerY = $gamePlayer.y;

    const playerNextX = $gameMap.roundXWithDirection(playerX, playerD);
    const playerNextY = $gameMap.roundYWithDirection(playerY, playerD);

    const nextTileRID = $gameMap.regionId(playerNextX, playerNextY);

    switch(nextTileRID){
        case 201:
            $gamePlayer.jump(0,2);
            break;
        default:
            break;
    }
}

// =============================================================================
// Scene Map 
// =============================================================================

function KE_Scene_Map (){
    this.initialize(...arguments);
}

KE_Scene_Map.prototype.start = Scene_Map.prototype.start;
KE_Scene_Map.prototype.update = Scene_Map.prototype.update;

Scene_Map.prototype.start = function(){
    KE_Scene_Map.prototype.start.call(this);
    KE_Scene_Map.prototype.playerGenderSprite();
}

Scene_Map.prototype.update = function(){
    KE_Scene_Map.prototype.update.call(this);
    KE_Scene_Map.prototype.customUpdate.call(this);       
}

KE_Scene_Map.prototype.customUpdate = function(){

}

KE_Scene_Map.prototype.playerGenderSprite = function(){
    // let genreBool = $gameVariables.value(2);
    
    // if(genreBool == 0){
    //     $gamePlayer.setImage("hero_f", 0);
    // }else if(genre_bool == 1){
    //     $gamePlayer.setImage("hero_f", 1);
    // }
}

// =============================================================================
// Sprite Actor
// =============================================================================

function KE_Sprite_Actor(){
    this.initialize(...arguments);
}

KE_Sprite_Actor.prototype.setBattler = Sprite_Actor.prototype.setBattler;

Sprite_Actor.prototype.setBattler = function(battler){
    KE_Sprite_Actor.prototype.setBattler.call(this, battler);
}