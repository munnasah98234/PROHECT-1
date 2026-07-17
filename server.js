app.get("/dashboard", isLoggedIn, (req, res) => {

    const user = req.session.user;

    res.send(`
<!DOCTYPE html>

<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Dashboard</title>

<link rel="stylesheet" href="/css/style.css">

</head>

<body>

<nav class="navbar">

<h2>Authentication System</h2>

<ul>

<li><a href="/dashboard">Home</a></li>

<li><a href="/logout">Logout</a></li>

</ul>

</nav>

<div class="dashboard">

<div class="profile-card">

<h1>👋 Welcome, ${user.name}</h1>

<p><strong>Email:</strong> ${user.email}</p>

<p><strong>Status:</strong> Logged In</p>

<a href="/logout">

<button>Logout</button>

</a>

</div>

<div class="cards">

<div class="info-card">

<h3>Profile</h3>

<p>Your account is active.</p>

</div>

<div class="info-card">

<h3>Security</h3>

<p>Password is securely encrypted using bcrypt.</p>

</div>

<div class="info-card">

<h3>Session</h3>

<p>You are currently logged in.</p>

</div>

</div>

</div>

</body>

</html>

`);

});