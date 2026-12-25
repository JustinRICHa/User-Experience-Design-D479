// entertainment page

// things to do
var fun = [
  { name: "Beaches of Yellow Leaf Bay", type: "Nature", area: "Taniti City", info: "White, sandy beaches circle the bay. Other beaches on the island are sandy or rocky.", soon: false },
  { name: "Native architecture walk", type: "Culture", area: "Taniti City", info: "Walk around Taniti City's native architecture. The city is flat and easy to walk.", soon: false },
  { name: "The active volcano", type: "Nature", area: "Island-wide", info: "A small, active volcano in the mountainous middle of the island and a top reason people visit.", soon: false },
  { name: "Rainforest hikes", type: "Nature", area: "Island-wide", info: "Lush tropical rainforest with trails to explore.", soon: false },
  { name: "Rainforest zip-lining", type: "Adventure", area: "Island-wide", info: "Zip through the rainforest canopy.", soon: false },
  { name: "Snorkeling", type: "Water", area: "Island-wide", info: "Explore the reefs and clear water.", soon: false },
  { name: "Chartered fishing tours", type: "Water", area: "Island-wide", info: "Go out on a chartered fishing tour.", soon: false },
  { name: "Boat and bus tours", type: "Tours", area: "Island-wide", info: "See the island by boat or by bus.", soon: false },
  { name: "Helicopter rides", type: "Tours", area: "Island-wide", info: "See the volcano, forest and coast from above.", soon: false },
  { name: "Local history museum", type: "Culture", area: "Merriton Landing", info: "Learn about the island's history.", soon: false },
  { name: "Art galleries", type: "Culture", area: "Merriton Landing", info: "Several galleries to look through.", soon: false },
  { name: "Pubs and a microbrewery", type: "Nightlife", area: "Merriton Landing", info: "Several pubs, including a microbrewery. No alcohol is served from midnight to 9 a.m.", soon: false },
  { name: "Dance club", type: "Nightlife", area: "Merriton Landing", info: "A new dance club.", soon: false },
  { name: "Movie theater", type: "Indoor fun", area: "Merriton Landing", info: "Go see a movie.", soon: false },
  { name: "Arcade", type: "Indoor fun", area: "Merriton Landing", info: "Games for all ages.", soon: false },
  { name: "Bowling", type: "Indoor fun", area: "Merriton Landing", info: "A bowling alley, good for a rainy day.", soon: false },
  { name: "Nine-hole golf course", type: "Outdoors", area: "Merriton Landing", info: "Expected to be operational by next year.", soon: true }
];

// ----- fill the type dropdown -----
function fillFunTypes() {
  var select = document.getElementById("funtype");
  var seen = [];
  for (var i = 0; i < fun.length; i++) {
    if (seen.indexOf(fun[i].type) == -1) {
      seen.push(fun[i].type);
      var option = document.createElement("option");
      option.value = fun[i].type;
      option.text = fun[i].type;
      select.add(option);
    }
  }
}

// ----- entertainment -----
function showFun() {
  var area = document.getElementById("funarea").value;
  var type = document.getElementById("funtype").value;

  var html = "";
  var found = 0;

  for (var i = 0; i < fun.length; i++) {
    var thing = fun[i];
    var ok = true;

    if (area != "" && thing.area != area) {
      ok = false;
    }
    if (type != "" && thing.type != type) {
      ok = false;
    }

    if (ok) {
      found = found + 1;
      html = html + '<div class="card">';
      html = html + "<h3>" + thing.name + "</h3>";
      html = html + '<p><span class="tag">' + thing.type + '</span><span class="tag">' + thing.area + "</span>";
      if (thing.soon) {
        html = html + '<span class="tag">Coming soon</span>';
      }
      html = html + "</p>";
      html = html + "<p>" + thing.info + "</p>";
      html = html + "</div>";
    }
  }

  if (found == 0) {
    html = "<p><b>Nothing matches.</b> Try another area or choose all types.</p>";
  }

  document.getElementById("funcount").innerHTML = found + " of " + fun.length + " activities";
  document.getElementById("funcards").innerHTML = html;
}

function resetFun() {
  document.getElementById("funarea").value = "";
  document.getElementById("funtype").value = "";
  showFun();
}


fillFunTypes();
showFun();
