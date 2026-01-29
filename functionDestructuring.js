const user = {
    id: 1,
    fullName: {
        firstName: "Devendra",
        lastName: "Solanki"
    },
    purchase: {
        electronic: ["M12", "F29", "G96"],
        cloths: ["Jeans", "T-shirt"],
    }
}

function getMobileName ({purchase: {electronic: items}}) {
    //log the item names
    items.forEach(item => {
        console.log(item);
        
    });
}

getMobileName(user);