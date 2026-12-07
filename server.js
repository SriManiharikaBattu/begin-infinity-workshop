const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("frontend"));
const users = [
    {
        "id": 1,
        "name": "John Doe",
        "image": "john.png",
        "gender": "Male"
    },
    {
        "id": 2,
        "name": "Jane Doe",
        "image": "jane.png",
        "gender": "Female"
    },
]

var newid = 3;

app.get("/api/users", function (req, res) {
    if (users.length == 0) {
        res.status(200).json({
            "message": "0 users found"
        })
    }
    res.status(200).json(users);
});

function findIndex(id) {
    for (var i = 0; i < users.length; i++) {
        if (users[i].id == id) {
            return i;
        }
    }
    return -1;
}

app.get("/api/users/randomuser", function (req, res) {
    var randomindex = Math.floor(Math.random() * users.length);
    return res.status(200).json(users[randomindex]);
})

app.get("/api/users/:id", function (req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);
    if (index == -1) {
        return res.status(400).json({
            "message": "user not found"
        });
    }
    res.status(200).json(users[index]);

});


app.post("/api/users", function (req, res) {
    if (!req.body.name || !req.body.image || !req.body.gender) {
        return res.status(400).json({
            "message": "All fields are required"
        })
    }
    const newUser = {
        "id": newid++,
        "name": req.body.name,
        "image": req.body.image,
        "gender": req.body.gender
    }
    users.push(newUser);
    return res.status(201).json(
        {
            "newUser": "User Created Successfully",
            newUser
        }
    )
});

app.patch("/api/users/:id", function (req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);
    if (index == -1) {
        return res.status(404).json({
            "message": "user not found"
        });
    }
    if (req.body.name) {
        users[index].name = req.body.name;
    }
    if (req.body.image) {
        users[index].image = req.body.image;
    }
    if (req.body.gender) {
        users[index].gender = req.body.gender;
    }
    return res.status(200).json({
        "message": "User updated successfully",
        "user": users[index]
    });

});

app.delete("/api/users/:id", function (req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);
    if (index == -1) {
        return res.status(404).json({
            "message": "user not found"
        });
    }
    var deletedUser = users[index];
    users.splice(index, 1);
    return res.status(200).json({
        "message": "User deleted successfully",
        "deletedUser": deletedUser
    });
});

app.listen(port, function () {
    console.log("Server is running on port: http://localhost: " + port);
});