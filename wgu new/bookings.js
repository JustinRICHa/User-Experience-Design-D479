
var lodging = [
  { name: "Bayside Hostel", type: "Hostel", area: "Taniti City", sleeps: 6, price: "$", info: "Dorm beds and private rooms near the bus stops and the harbor." },
  { name: "Merriton Backpackers", type: "Hostel", area: "Merriton Landing", sleeps: 4, price: "$", info: "A short walk to the pubs, arcade and bowling alley." },
  { name: "Palm Court Inn", type: "Family hotel", area: "Taniti City", sleeps: 4, price: "$$", info: "Family-run rooms close to the native architecture and the beach." },
  { name: "Kalani Family Hotel", type: "Family hotel", area: "Merriton Landing", sleeps: 5, price: "$$", info: "Family-run, with restaurants and tour pickups within walking distance." },
  { name: "The Taniti Resort", type: "Resort", area: "Merriton Landing", sleeps: 10, price: "$$$", info: "The island's four-star resort. Room blocks for larger parties." },
  { name: "Breadfruit B&B", type: "Bed and breakfast", area: "Taniti City", sleeps: 3, price: "$$", info: "Small guesthouse with breakfast included." },
  { name: "Lantern Hill B&B", type: "Bed and breakfast", area: "Merriton Landing", sleeps: 4, price: "$$", info: "Quiet rooms above the bay, an easy walk to the Landing." },
  { name: "Reef Cottage", type: "Beach house", area: "Taniti City", sleeps: 12, price: "$$$", info: "Sleeps a big family or wedding party, steps from the sand." },
  { name: "Sandbar House", type: "Beach house", area: "Merriton Landing", sleeps: 8, price: "$$$", info: "Private beach house with room for a group." },
  { name: "Harbor View Condo", type: "Condo", area: "Taniti City", sleeps: 4, price: "$$$", info: "Private condo overlooking Yellow Leaf Bay." },
  { name: "Landing Loft Condo", type: "Condo", area: "Merriton Landing", sleeps: 6, price: "$$", info: "Two-bedroom condo in the middle of the activity area." }
];

var chosenLodging = "";

function fillLodgingTypes() {
  var select = document.getElementById("lodgingtype");
  var seen = [];
  for (var i = 0; i < lodging.length; i++) {
    if (seen.indexOf(lodging[i].type) == -1) {
      seen.push(lodging[i].type);
      var option = document.createElement("option");
      option.value = lodging[i].type;
      option.text = lodging[i].type;
      select.add(option);
    }
  }
}

function showLodging() {
  var party = parseInt(document.getElementById("partysize").value);
  if (isNaN(party) || party < 1) {
    party = 1;
  }
  var type = document.getElementById("lodgingtype").value;
  var area = document.getElementById("lodgingarea").value;

  var html = "";
  var found = 0;

  for (var i = 0; i < lodging.length; i++) {
    var place = lodging[i];
    var ok = true;

    if (place.sleeps < party) {
      ok = false;
    }
    if (type != "" && place.type != type) {
      ok = false;
    }
    if (area != "" && place.area != area) {
      ok = false;
    }

    if (ok) {
      found = found + 1;
      html = html + '<div class="card">';
      html = html + "<h3>" + place.name + "</h3>";
      html = html + '<p><span class="tag">' + place.type + '</span><span class="tag">' + place.area + '</span><span class="tag">' + place.price + "</span></p>";
      html = html + "<p>" + place.info + "</p>";
      html = html + '<p class="small">Fits up to ' + place.sleeps + " people</p>";
      html = html + '<button onclick="openRequest(' + i + ')">Request this stay</button>';
      html = html + "</div>";
    }
  }

  if (found == 0) {
    html = "<p><b>No places match.</b> Try a smaller party, a different lodging type, or both areas. Beach houses and the resort fit the biggest groups.</p>";
    document.getElementById("lodgingcount").innerHTML = "";
  } else {
    document.getElementById("lodgingcount").innerHTML = found + " of " + lodging.length + " places fit a party of " + party;
  }

  document.getElementById("lodgingcards").innerHTML = html;
}

function resetLodging() {
  document.getElementById("partysize").value = 2;
  document.getElementById("lodgingtype").value = "";
  document.getElementById("lodgingarea").value = "";
  document.getElementById("requestbox").style.display = "none";
  showLodging();
}


function openRequest(index) {
  chosenLodging = lodging[index].name;
  var party = parseInt(document.getElementById("partysize").value);
  if (isNaN(party) || party < 1) {
    party = 1;
  }

  var box = document.getElementById("requestbox");
  var html = "<h3>Request: " + chosenLodging + "</h3>";
  html = html + "<p>Tell the lodging when you would like to stay.</p>";
  html = html + '<label for="reqname">Your name</label><input type="text" id="reqname">';
  html = html + '<label for="reqdate">Arrival date</label><input type="date" id="reqdate">';
  html = html + '<label for="reqnights">Nights</label><input type="number" id="reqnights" min="1" value="5">';
  html = html + '<label for="reqparty">Party size</label><input type="number" id="reqparty" min="1" value="' + party + '">';
  html = html + '<button onclick="sendRequest()">Send request</button> ';
  html = html + '<button onclick="closeRequest()">Cancel</button>';
  box.innerHTML = html;
  box.style.display = "block";
  box.scrollIntoView();
}

function sendRequest() {
  var name = document.getElementById("reqname").value;
  var date = document.getElementById("reqdate").value;
  var box = document.getElementById("requestbox");

  if (name == "" || date == "") {
    alert("Please enter your name and an arrival date.");
    return;
  }

  var html = "<p><b>Thanks, " + name + ". This is only a prototype, so nothing was actually sent.</b></p>";
  html = html + "<p>A real site would send your dates for " + chosenLodging + " to the lodging, and they would confirm if it is available.</p>";
  html = html + '<button onclick="closeRequest()">Close</button>';
  box.innerHTML = html;
}

function closeRequest() {
  document.getElementById("requestbox").style.display = "none";
}

fillLodgingTypes();


var params = window.location.search;
if (params.indexOf("area=") != -1) {
  var areaFromLink = decodeURIComponent(params.split("area=")[1]);
  document.getElementById("lodgingarea").value = areaFromLink;
}

showLodging();
