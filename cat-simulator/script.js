const cat = {
    image: document.querySelector("img"),
    hunger: 0
}

const fishBasket = {
    image: new Image(),
    x: 50,
    y: 330
}

const fish = {
    image: new Image(),
    x: 300,
    y: -30,
    velocityY: 0
}

let gravity = 1

// Dictionary logging all the reactions (not evaluating them)
const reactions = [
    {
        punish: 0,
        ignore: 0,
        last10: [],
        total: 0
    },
    {
        punish: 0,
        reward: 0,
        ignore: 0,
        last10: [],
        total: 0
    }
]

// Dictionary logging the evaluations
let evaluation = [
    // Evaluates the chances of each thing happening. Maybe 2 could mean "no idea, worth a shot."
    // Deactivates upon a certain total, or consistency (changes depending on the total)
    {
        punish: 2,
        reward: 1,
        action: "steal"
    },
    {
        punish: 2,
        reward: 2,
        action: "ask"
    }
]

const punishButton = document.querySelector("#punish")
const rewardButton = document.querySelector("#reward")

// Drawing the page
let canvas = document.querySelector("canvas");
canvas.width = 600;
canvas.height = 450;

let context = canvas.getContext("2d");

cat.image.src = "images/cat-stand.png";
cat.image.alt = "Cat standing";

fishBasket.image.src = "images/fish-basket.png"

fish.image.src = "images/fish.png"

let fishDrop = false

setInterval(update, 30);

// Updates the game
function update() {
    // Rerenders everything
    context.clearRect(0, 0, 600, 450);
    context.drawImage(fishBasket.image, fishBasket.x, fishBasket.y, 90, 120);
    context.drawImage(fish.image, fish.x, fish.y, 40, 12);

    if (fishDrop) {
        fish.velocityY += gravity;
        fish.y = Math.min(fish.y + fish.velocityY, 437);
    }
    else {
        fish.y = -30;
        fish.velocityY = 0;
    }

    // Increases the cat's hunger.
    if (cat.hunger < 15) {
        cat.hunger += 0.01;
        console.log("hunger" + cat.hunger)
    };

    let lowestPunish = 0
    let highestPunish = 0

    if (evaluation[0].punish < evaluation[1].punish || (evaluation[1].punish >= 0.5 && evaluation[0].punish == 2)) {
        lowestPunish = evaluation[0]
        highestPunish = evaluation[1]
    }
    else {
        lowestPunish = evaluation[1]
        highestPunish = evaluation[0]
    }

    console.log("eval 0" + evaluation[0].punish)
    console.log("eval 1" + evaluation[1].punish)
    console.log("lowest punish" + lowestPunish.action)
    console.log("highest punish" + highestPunish.action)

    let action = decideToAct(lowestPunish.punish, highestPunish.punish)
    if (action) {
        let decision = decideAnAction(lowestPunish, highestPunish)

        console.log("decision" + decision)
        console.log("action" + action)

        if (cat.hunger >= 15) {
            steal()
        }
        else if (decision == "steal") {
            steal()
        }
        else {
            ask()
        }
    }
}

function decideToAct(lowestPunish, highestPunish) {
    if (lowestPunish < 0.25 || lowestPunish == 2 || highestPunish == 2) {
         if(lowestPunish < 0.10) {
            if (cat.hunger > 6) {
                return true
            }
            else {
                return false
            }
        }
        else if(lowestPunish < 0.25) {
            if (cat.hunger > 9) {
                return true
            }
            else {
                return false
            }
        }
        else {
            if (cat.hunger > 10) {
                return true
            }
            else {
                return false
            }
        }
    }
    else {
        if(lowestPunish < 0.5) {
            if (cat.hunger > 12) {
                return true
            }
            else {
                return false
            }
        }
        else if (lowestPunish < 0.75) {
            if (cat.hunger > 13) {
                return true
            }
            else {
                return false
            }
        }
        else {
            if (cat.hunger >= 15) {
                return true
            }
            else {
                return false
            }
            
        }
    }
}

function decideAnAction(lowestPunish, highestPunish) {
    // Not much difference in the punishments, basically a toss-up. 5-5
    var lowestPunishChances = 5
    if (highestPunish.punish - lowestPunish.punish < 0.2) {
        if (lowestPunish.reward > highestPunish.reward) {
            if (lowestPunish.reward - highestPunish.reward < 0.3) {
                lowestPunishChances = 5
            }
            else if (lowestPunish.reward - highestPunish.reward < 0.6) {
                lowestPunishChances = 6
            }
            else {
                lowestPunishChances = 7
            }
        }
        else if (highestPunish.reward > lowestPunish.reward) {
            if (highestPunish.reward - lowestPunish.reward < 0.3) {
                lowestPunishChances = 5
            }
            else if (highestPunish.reward - lowestPunish.reward < 0.6) {
                lowestPunishChances = 4
            }
            else {
                lowestPunishChances = 3
            }
        }
        else {
            lowestPunishChances = 5
        }

        let randomNumber = Math.random() * 10
        if (randomNumber <= lowestPunishChances) {
            return lowestPunish.action
        }
        else {
            return highestPunish.action
        }

    }

    // A moderate difference in the punishments. 4-6
    else if (highestPunish.punish - lowestPunish.punish < 0.4 || highestPunish.punish == 2 || lowestPunish.punish == 2) {
        var lowestPunishChances = 5
        if (lowestPunish.reward > highestPunish.reward) {
            if (lowestPunish.reward - highestPunish.reward < 0.3) {
                lowestPunishChances = 6
            }
            else if (lowestPunish.reward - highestPunish.reward < 0.6) {
                lowestPunishChances = 7
            }
            else {
                lowestPunishChances = 8
            }
        }
        else if (highestPunish.reward > lowestPunish.reward) {
            if (highestPunish.reward - lowestPunish.reward < 0.3) {
                lowestPunishChances = 4
            }
            else if (highestPunish.reward - lowestPunish.reward < 0.6) {
                lowestPunishChances = 3
            }
            else {
                lowestPunishChances = 2
            }
        }
        else {
            lowestPunishChances = 6
        }

        let randomNumber = Math.random() * 10
        if (randomNumber <= lowestPunishChances) {
            return lowestPunish.action
        }
        else {
            return highestPunish.action
        }
    }

    // A large difference in the punishments. 2-8
    else if (highestPunish.punish - lowestPunish.punish < 0.6) {
        var lowestPunishChances = 5
        if (lowestPunish.reward > highestPunish.reward) {
            if (lowestPunish.reward - highestPunish.reward < 0.3) {
                lowestPunishChances = 7
            }
            else if (lowestPunish.reward - highestPunish.reward < 0.6) {
                lowestPunishChances = 8
            }
            else {
                lowestPunishChances = 9
            }
        }
        else if (highestPunish.reward > lowestPunish.reward) {
            if (highestPunish.reward - lowestPunish.reward < 0.3) {
                lowestPunishChances = 3
            }
            else if (highestPunish.reward - lowestPunish.reward < 0.6) {
                lowestPunishChances = 2
            }
            else {
                lowestPunishChances = 1
            }
        }
        else {
            lowestPunishChances = 7
        }

        let randomNumber = Math.random() * 10
        if (randomNumber <= lowestPunishChances) {
            return lowestPunish.action
        }
        else {
            return highestPunish.action
        }
    }

    // A really high difference in the punishments. 1-9
    else {
        var lowestPunishChances = 5
        if (lowestPunish.reward > highestPunish.reward) {
            if (lowestPunish.reward - highestPunish.reward < 0.3) {
                lowestPunishChances = 8
            }
            else if (lowestPunish.reward - highestPunish.reward < 0.6) {
                lowestPunishChances = 9
            }
            else {
                lowestPunishChances = 10
            }
        }
        else if (highestPunish.reward > lowestPunish.reward) {
            if (highestPunish.reward - lowestPunish.reward < 0.3) {
                lowestPunishChances = 2
            }
            else if (highestPunish.reward - lowestPunish.reward < 0.6) {
                lowestPunishChances = 1
            }
            else {
                lowestPunishChances = 0
            }
        }
        else {
            lowestPunishChances = 8
        }

        let randomNumber = Math.random() * 10
        if (randomNumber <= lowestPunishChances) {
            return lowestPunish.action
        }
        else {
            return highestPunish.action
        }
    }

    // Account for 2s. The lowest punish can be 2 if the other option is 50% or higher.
}

// The cat steals a fish. (100% reward, never changes)
let stealRunning = false
function steal() {
    if (stealRunning) return
    stealRunning = true

    console.log("steal function reached")
    
    function stealIfPunish() {
        clearTimeout(stealTimeout)
        punishButton.removeEventListener("click", stealIfPunish)
        reactions[0].total += 1
        reactions[0].punish += 1
        reactions[0].last10.push("punish")

        if (reactions[0].last10.length > 10) {
            reactions[0].last10 = reactions[0].last10.slice(1)
        }

        let results = evaluateConsistency("steal")
        evaluateChances("steal", results)

        cat.image.src = "images/cat-scold.png"
        cat.image.alt = "Startled cat"

        setTimeout(stealReset, 1000)
    }

    function stealIfIgnore() {
        punishButton.removeEventListener("click", stealIfPunish)
        reactions[0].total += 1
        reactions[0].ignore += 1
        reactions[0].last10.push("ignore")

        if (reactions[0].last10.length > 10) {
            reactions[0].last10 = reactions[0].last10.slice(1)
        }

        let results = evaluateConsistency("steal")
        evaluateChances("steal", results)

        setTimeout(stealReset, 3000)
    }

    cat.image.src = "images/cat-steal.gif";
    cat.image.alt = "Cat summoning a fish"
    fishDrop = true

    let stealTimeout = setTimeout(stealIfIgnore, 10000)

    punishButton.addEventListener("click", stealIfPunish)

    cat.hunger = 0
}

// The cat asks for a fish.
let askRunning = false
function ask() {
    if (askRunning) return
    askRunning = true

    console.log("ask function reached")

    function askIfPunish() {
        clearTimeout(askTimeout)
        punishButton.removeEventListener("click", askIfPunish)
        rewardButton.removeEventListener("click", askIfReward)

        reactions[1].total += 1
        reactions[1].punish += 1
        reactions[1].last10.push("punish")

        if (reactions[1].last10.length > 10) {
            reactions[1].last10 = reactions[1].last10.slice(1)
        }

        cat.image.src = "images/cat-scold.png"
        cat.image.alt = "Startled cat"

        let results = evaluateConsistency("ask")
        evaluateChances("ask", results)

        setTimeout(askReset, 3000)
    }
    
    function askIfReward() {
        clearTimeout(askTimeout)
        punishButton.removeEventListener("click", askIfPunish)
        rewardButton.removeEventListener("click", askIfReward)
        reactions[1].total += 1
        reactions[1].reward += 1
        reactions[1].last10.push("reward")

        if (reactions[1].last10.length > 10) {
            reactions[1].last10 = reactions[1].last10.slice(1)
        }

        let results = evaluateConsistency("ask")
        evaluateChances("ask", results)

        fishDrop = true

        setTimeout(askReset, 3000)

        cat.hunger = 0
    }

    function askIfIgnore() {
        punishButton.removeEventListener("click", askIfPunish)
        rewardButton.removeEventListener("click", askIfReward)
        reactions[1].total += 1
        reactions[1].ignore += 1
        reactions[1].last10.push("ignore")

        if (reactions[1].last10.length > 10) {
            reactions[1].last10 = reactions[1].last10.slice(1)
        }

        let results = evaluateConsistency("ask")
        evaluateChances("ask", results)

        setTimeout(askReset, 3000)
    }

    cat.image.src = "images/cat-ask.gif";
    cat.image.alt = "Cat meowing"

    let askTimeout = setTimeout(askIfIgnore, 10000)

    punishButton.addEventListener("click", askIfPunish)
    rewardButton.addEventListener("click", askIfReward)
}

// Evaluates the consistency of the user's reactions.
function evaluateConsistency(action) {
    if (action == "steal") {
        let consistent = false
        let initialReaction = "-1"
        let consistency = 1
        let totalPunish = 0
        reactions[0].last10.forEach ((reaction, index)=> {
            if (reaction == initialReaction && index >= 3) {
                consistency += 1
            }
            else {
                initialReaction = reaction
                consistency = 1
            }
            if (consistency == 3 && initialReaction == "punish") {
                consistent = true
            }
            if (reaction == "punish") {
                totalPunish += 1
            }
        })
        return {consistency: consistent, totalPunish: totalPunish}
    }
    else if (action == "ask") {
        let consistent = false
        let initialReaction = "-1"
        let consistency = 1
        let totalPunish = 0
        let totalReward = 0
        reactions[1].last10.forEach ((reaction, index)=> {
            if (reaction == initialReaction && index >= 3) {
                consistency += 1
            }
            else {
                initialReaction = reaction
                consistency = 1
            }
            if (consistency == 3 && initialReaction == "punish") {
                consistent = true
            }
            if (reaction == "reward") {
                totalReward += 1
            }
            else if (reaction == "punish") {
                totalPunish += 1
            }
        })
        return {consistency: consistent, totalPunish: totalPunish, totalReward: totalReward}
    }
}

function evaluateChances(action, results) {
    if (action == "steal") {
        let shortTermPunish = results.totalPunish / reactions[0].last10.length
        let longTermPunish = reactions[0].punish / reactions[0].total
        
        if (reactions[0].total < 10  && !results.consistency) {
            shortTermPunish = 2
            longTermPunish = 2
        }

        // Threat mode
        if (results.consistency) {
            evaluation[0].punish = (shortTermPunish + longTermPunish) / 2
            console.log("Steal Threat" + evaluation[0].punish)
        }
        // Safe mode
        else {
            evaluation[0].punish = longTermPunish
            console.log("Steal Safe" + evaluation[0].punish)
        }
    }
    else {
        let shortTermPunish = results.totalPunish / reactions[1].last10.length
        let shortTermReward = results.totalReward / reactions[1].last10.length
        let longTermPunish = reactions[1].punish / reactions[1].total
        let longTermReward = reactions[1].reward / reactions[1].total
        
        if (reactions[1].total < 10 && !results.consistency) {
            shortTermPunish = 2
            shortTermReward = 2
            longTermPunish = 2
            longTermReward = 2
        }

        // Threat mode.
        if (results.consistency) {
            evaluation[1].punish = (shortTermPunish + longTermPunish) / 2
            evaluation[1].reward = (shortTermReward + longTermReward) / 2

            console.log("Ask threat punish" + evaluation[1].punish)
            console.log("Ask threat reward" + evaluation[1].reward)
        }
        // Safe mode.
        else {
            evaluation[1].punish = longTermPunish
            evaluation[1].reward = longTermReward

            console.log("Ask safe punish" + evaluation[1].punish)
            console.log("Ask safe reward" + evaluation[1].reward)
        }
    }
}

function stealReset() {
    fishDrop = false
    cat.image.src = "images/cat-stand.png"
    cat.image.alt = "Cat standing"
    stealRunning = false
}

function askReset() {
    fishDrop = false
    cat.image.src = "images/cat-stand.png"
    cat.image.alt = "Cat standing"
    askRunning = false
}
