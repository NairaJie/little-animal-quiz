// story.js
// Paints the result as a picture for Instagram Stories (1080 x 1920 pixels).
// A <canvas> is a sheet of paper for code: everything is drawn step by step,
// and something drawn later covers what was drawn before.
// Places are written as x (from the left) and y (from the top).

const storyWidth = 1080;
const storyHeight = 1920;
const storyCenter = storyWidth / 2;

const storyColors = {
  text: "#5B3730",
  title: "#F0709F",
  pink: "#FFB0CF",
  softPink: "#FFDCEA",
  mint: "#A6EBDC",
  cream: "#FFFBF2",
};

// The same background colors as on the result page.
const storyBackgrounds = {
  capybara: "#D3F7EF",
  puppy: "#D3EBFF",
  cat: "#FFDCEA",
  hedgehog: "#FFF0BF",
};

// Gives back the finished picture as a PNG file.
// Instagram covers the top and bottom of a Story with its own buttons,
// so all the text stays between y = 250 and y = 1580.
async function paintStory(animalType, itemType, greeting) {
  const animal = animals[animalType];
  const item = items[itemType];
  const background = storyBackgrounds[animalType];

  // Wait until the fonts and pictures are ready.
  await Promise.all([
    document.fonts.load("700 80px Borel"),
    document.fonts.load("600 42px Fredoka"),
    document.fonts.load("500 50px Fredoka"),
    document.fonts.load("400 40px Delius"),
  ]);
  const pictures = await Promise.all([
    loadPicture("assets/" + animalType + ".webp"),
    loadPicture("assets/" + itemType + ".webp"),
    loadPicture("assets/" + animalType + "-paws.webp"),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = storyWidth;
  canvas.height = storyHeight;
  const pen = canvas.getContext("2d"); // the tool we draw with
  pen.textAlign = "center";

  paintBackground(pen, background);
  paintCard(pen);

  // Words above the animal
  const title = uiText.resultTitle
    .replace("{animal}", animal.name)
    .replace("{item}", item.name);
  if (greeting !== "") {
    writeLine(pen, greeting, 292, 50, "500", "Fredoka", storyColors.text);
  }
  writeTitle(pen, title);

  // The animal, the item and the paws, on top of a round background
  paintCircle(pen, storyCenter, 815, 300, background);
  paintStitches(pen, storyCenter, 815, 280);
  pictures.forEach(function (picture) {
    pen.drawImage(picture, storyCenter - 290, 525, 580, 580);
  });

  // Words below the animal
  writeLine(pen, animal.nickname, 1200, 52, "700", "Borel", storyColors.text);
  paintLabels(pen, animal.attachmentStyle, item.loveLanguage, 1228);
  writeLine(pen, uiText.feelsLikeLoveLabel, 1372, 42, "600", "Fredoka", storyColors.title);
  writeLine(pen, item.feelsLikeLove, 1428, 40, "400", "Delius", storyColors.text);
  writeLine(pen, uiText.title, 1524, 36, "400", "Delius", storyColors.text);
  writeLine(pen, siteAddress(), 1568, 32, "400", "Delius", storyColors.text);

  return new Promise(function (resolve, reject) {
    canvas.toBlob(function (file) {
      if (file) resolve(file);
      else reject(new Error("The picture is empty"));
    }, "image/png");
  });
}

// ---------- Small helpers ----------

function loadPicture(address) {
  const picture = new Image();
  picture.src = address;
  return picture.decode().then(function () {
    return picture;
  });
}

// For example "nairajie.github.io/little-animal-quiz".
function siteAddress() {
  const address = window.location.host + window.location.pathname;
  return address.replace("index.html", "").replace(/\/$/, "");
}

// ---------- Words ----------

// Writes one line in the middle. If it is too wide, the letters get smaller.
function writeLine(pen, text, y, size, weight, font, color) {
  const widest = 840;
  pen.font = weight + " " + size + "px " + font;
  const width = pen.measureText(text).width;
  if (width > widest) {
    const smallerSize = Math.floor((size * widest) / width);
    pen.font = weight + " " + smallerSize + "px " + font;
  }
  pen.fillStyle = color;
  pen.fillText(text, storyCenter, y);
}

// Writes the title on two lines: "The Cat" and "with a Letter".
function writeTitle(pen, title) {
  const splitAt = title.indexOf(" with ");
  writeLine(pen, title.slice(0, splitAt), 390, 84, "700", "Borel", storyColors.title);
  writeLine(pen, title.slice(splitAt + 1), 484, 72, "700", "Borel", storyColors.title);
}

// The two colored labels, next to each other and together in the middle.
function paintLabels(pen, firstText, secondText, y) {
  const height = 68;
  const space = 20; // between the labels
  const padding = 32; // left and right of the words
  pen.font = "400 38px Delius";
  const firstWidth = pen.measureText(firstText).width + padding * 2;
  const secondWidth = pen.measureText(secondText).width + padding * 2;
  const firstLeft = storyCenter - (firstWidth + space + secondWidth) / 2;
  const secondLeft = firstLeft + firstWidth + space;

  paintRoundBox(pen, firstLeft, y, firstWidth, height, height / 2, storyColors.pink);
  paintRoundBox(pen, secondLeft, y, secondWidth, height, height / 2, storyColors.mint);
  pen.fillStyle = storyColors.text;
  pen.fillText(firstText, firstLeft + firstWidth / 2, y + 47);
  pen.fillText(secondText, secondLeft + secondWidth / 2, y + 47);
}

// ---------- Shapes ----------

function paintRoundBox(pen, x, y, width, height, corner, color) {
  pen.fillStyle = color;
  pen.beginPath();
  pen.roundRect(x, y, width, height, corner);
  pen.fill();
}

function paintCircle(pen, x, y, radius, color) {
  pen.fillStyle = color;
  pen.beginPath();
  pen.arc(x, y, radius, 0, Math.PI * 2);
  pen.fill();
}

// A dashed white circle that looks like sewing.
function paintStitches(pen, x, y, radius) {
  pen.strokeStyle = "#FFFFFF";
  pen.lineWidth = 6;
  pen.setLineDash([22, 16]);
  pen.beginPath();
  pen.arc(x, y, radius, 0, Math.PI * 2);
  pen.stroke();
  pen.setLineDash([]);
}

// A star with five points. "turn" tilts it a little.
function paintStar(pen, x, y, size, turn, color) {
  pen.beginPath();
  for (let i = 0; i < 10; i++) {
    const distance = i % 2 === 0 ? size : size * 0.55; // a point, then a valley
    const angle = (Math.PI * i) / 5 - Math.PI / 2 + turn;
    pen.lineTo(x + distance * Math.cos(angle), y + distance * Math.sin(angle));
  }
  pen.closePath();
  pen.fillStyle = color;
  pen.strokeStyle = color; // a thick line of the same color makes the points round
  pen.lineWidth = size * 0.3;
  pen.lineJoin = "round";
  pen.fill();
  pen.stroke();
}

// ---------- Background and card ----------

function paintBackground(pen, color) {
  pen.fillStyle = color;
  pen.fillRect(0, 0, storyWidth, storyHeight);

  // See-through white stripes
  pen.fillStyle = "rgba(255, 255, 255, 0.55)";
  for (let x = 0; x < storyWidth; x += 120) {
    pen.fillRect(x, 0, 60, storyHeight);
  }

  // Pink awning at the top and a pink ground at the bottom, both with a scalloped edge
  pen.fillStyle = storyColors.pink;
  pen.fillRect(0, 0, storyWidth, 90);
  pen.fillRect(0, storyHeight - 90, storyWidth, 90);
  for (let x = 45; x < storyWidth; x += 90) {
    paintCircle(pen, x, 90, 45, storyColors.pink);
    paintCircle(pen, x, storyHeight - 90, 45, storyColors.pink);
  }

  // Each star: x, y, size, tilt and color
  const stars = [
    [150, 172, 24, -0.2, "#FFD968"],
    [930, 174, 22, 0.3, "#FF9CC2"],
    [540, 170, 16, 0.1, "#CFB9FF"],
    [140, 1700, 36, 0.2, "#FF9CC2"],
    [360, 1752, 22, -0.3, "#8FE0CF"],
    [560, 1694, 28, 0.1, "#FFD968"],
    [750, 1756, 20, 0.4, "#CFB9FF"],
    [940, 1698, 34, -0.2, "#8FE0CF"],
  ];
  stars.forEach(function (star) {
    paintStar(pen, ...star);
  });
}

// The cream card with a stitched line inside.
function paintCard(pen) {
  paintRoundBox(pen, 70, 208, 940, 1404, 70, storyColors.pink);
  paintRoundBox(pen, 82, 220, 916, 1380, 60, storyColors.cream);
  pen.strokeStyle = storyColors.softPink;
  pen.lineWidth = 6;
  pen.setLineDash([22, 16]);
  pen.beginPath();
  pen.roundRect(100, 238, 880, 1344, 46);
  pen.stroke();
  pen.setLineDash([]);
}
