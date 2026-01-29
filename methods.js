function UserConstrutor () {
    console.log("Welcome new User");
}

const user = {
    id: 1,
    userCon: UserConstrutor,
    anotherCon () {
        console.log("Welcome User")
    },
    fullName: {
        firstName: "Devendra",
        lastName: "Solanki"
    },
    purchase: {
        electronic: ["M12", "F29", "G96"],
        cloths: ["Jeans", "T-shirt"],
    }
}

new user.userCon()
// new user.anotherCon()