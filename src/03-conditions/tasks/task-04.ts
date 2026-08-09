/**
 * A hotel determines room availability using the following rules.
 * First, the system checks whether rooms are still available.
 * If rooms are available:
 * - Premium members receive a free room upgrade.
 * - Regular customers receive the reserved room only.
 * 
 * If no rooms are available:
 * - Premium members are placed on the priority waiting list.
 * - Regular customers are informed that no rooms are available.
 * 
 * Today's reservation:
 * | Information    | Value       |
 * | -------------- | ----------- |
 * | Customer Name  | Nadia Putri |
 * | Premium Member | Yes         |
 * | Room Available | No          |
 * 
 * The system should display the appropriate message.
 * Student Tasks: 
 * 1. Declare all variables.
 * 2. Implement the logic using nested if statements.
 * 3. Display the reservation result.
 */

interface information {
    customerName: string;
    PremiumMember: boolean;
    roomAvailable : boolean;
    upgradeRoom: boolean;
}

const b: information = {
    customerName: "Nadia Putri",
    PremiumMember: true,
    roomAvailable: false,
    upgradeRoom : true,
}

if(b.roomAvailable){
    if(b.PremiumMember){
        console.log("you got free receive room upgrade")
    } else{
        console.log("you could reserved a room")
    }
} else{
    if(b.PremiumMember){
        console.log("You are priority  in the waiting list")
    }
    else{
        console.log("the room is full reserved, sorry")
    }
}