// =============================================================================
// Same Type Attack Bonus
// =============================================================================
Game_Action.prototype.evalDamageFormula = function(target) {
    try {
        const item = this.item();
        const a = this.subject(); // eslint-disable-line no-unused-vars
        const b = target; // eslint-disable-line no-unused-vars
        const v = $gameVariables._data; // eslint-disable-line no-unused-vars
        const sign = [3, 4].includes(item.damage.type) ? -1 : 1;

        let value = Math.max(eval(item.damage.formula), 0) * sign;
        let subjectMeta = a.isActor() ? a.actor().meta.typeElement : a.enemy().meta.typeElement;

        if(this.item().meta.typeElement == subjectMeta){
            value *= 1.5;
            return isNaN(value) ? 0 : value;
        }else{
            return isNaN(value) ? 0 : value;
        }

    } catch (e) {
        return 0;
    }
};

// =============================================================================
// 
// =============================================================================

BattleManager.startAction = function(){

    const subject = this._subject;
    const action = subject ? subject.currentAction() : null;
    const item = action ? action.item() : null;

    if(subject && item && DataManager.isSkill(item)){
        // alert(`${subject.name()} utilise la compétence ${item.id}`);
    }

    KE_BattleManager.prototype.startAction.call(this);
}