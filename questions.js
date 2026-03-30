const questions = [
    // HTML (1–17)
    {
        question: "What does HTML stand for?",
        options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language", "Hyper Tool Markup Language"],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which tag is used to create a hyperlink?",
        options: ["<a>", "<link>", "<href>", "<url>"],
        answer: "<a>"
    },
    {
        question: "Which tag is used for images?",
        options: ["<img>", "<image>", "<pic>", "<src>"],
        answer: "<img>"
    },
    {
        question: "Which tag is used for paragraph?",
        options: ["<p>", "<para>", "<text>", "<h1>"],
        answer: "<p>"
    },
    {
        question: "Which tag is used for headings?",
        options: ["<h1>", "<head>", "<heading>", "<title>"],
        answer: "<h1>"
    },
    {
        question: "Which attribute is used for image source?",
        options: ["href", "src", "alt", "link"],
        answer: "src"
    },
    {
        question: "Which tag creates a line break?",
        options: ["<br>", "<lb>", "<break>", "<line>"],
        answer: "<br>"
    },
    {
        question: "Which tag is used for lists?",
        options: ["<ul>", "<li>", "<list>", "<ol>"],
        answer: "<ul>"
    },
    {
        question: "Which tag defines a table?",
        options: ["<table>", "<tr>", "<td>", "<th>"],
        answer: "<table>"
    },
    {
        question: "Which tag defines table row?",
        options: ["<tr>", "<td>", "<th>", "<row>"],
        answer: "<tr>"
    },
    {
        question: "Which tag defines table data?",
        options: ["<td>", "<tr>", "<th>", "<data>"],
        answer: "<td>"
    },
    {
        question: "Which tag is used for forms?",
        options: ["<form>", "<input>", "<button>", "<label>"],
        answer: "<form>"
    },
    {
        question: "Which input type is used for password?",
        options: ["text", "password", "secure", "hidden"],
        answer: "password"
    },
    {
        question: "Which tag is used for buttons?",
        options: ["<button>", "<btn>", "<click>", "<input>"],
        answer: "<button>"
    },
    {
        question: "Which tag is used for navigation links?",
        options: ["<nav>", "<menu>", "<link>", "<ul>"],
        answer: "<nav>"
    },
    {
        question: "Which tag is used for division?",
        options: ["<div>", "<section>", "<span>", "<box>"],
        answer: "<div>"
    },
    {
        question: "Which tag is inline?",
        options: ["<span>", "<div>", "<p>", "<section>"],
        answer: "<span>"
    },

    // CSS (18–34)
    {
        question: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Color Style Sheets"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which property changes text color?",
        options: ["font-color", "color", "text-color", "style"],
        answer: "color"
    },
    {
        question: "Which property changes background color?",
        options: ["bgcolor", "background-color", "color", "background"],
        answer: "background-color"
    },
    {
        question: "Which property controls text size?",
        options: ["font-size", "text-size", "size", "font"],
        answer: "font-size"
    },
    {
        question: "Which property is used for margin?",
        options: ["padding", "margin", "border", "spacing"],
        answer: "margin"
    },
    {
        question: "Which property is used for padding?",
        options: ["padding", "margin", "space", "border"],
        answer: "padding"
    },
    {
        question: "Which property sets border?",
        options: ["border", "outline", "frame", "edge"],
        answer: "border"
    },
    {
        question: "Which property makes text bold?",
        options: ["font-weight", "font-style", "bold", "text-bold"],
        answer: "font-weight"
    },
    {
        question: "Which property aligns text?",
        options: ["text-align", "align", "position", "layout"],
        answer: "text-align"
    },
    {
        question: "Which display value makes element block?",
        options: ["inline", "block", "flex", "none"],
        answer: "block"
    },
    {
        question: "Which display value makes element flexible?",
        options: ["flex", "grid", "block", "inline"],
        answer: "flex"
    },
    {
        question: "Which property is used for flex direction?",
        options: ["flex-direction", "direction", "flex", "layout"],
        answer: "flex-direction"
    },
    {
        question: "Which property centers items in flex?",
        options: ["justify-content", "align-items", "center", "flex-center"],
        answer: "justify-content"
    },
    {
        question: "Which property controls position?",
        options: ["position", "display", "float", "align"],
        answer: "position"
    },
    {
        question: "Which position value is default?",
        options: ["static", "relative", "absolute", "fixed"],
        answer: "static"
    },
    {
        question: "Which property adds shadow?",
        options: ["shadow", "box-shadow", "text-shadow", "effect"],
        answer: "box-shadow"
    },
    {
        question: "Which property rounds corners?",
        options: ["border-radius", "radius", "corner", "round"],
        answer: "border-radius"
    },

    // JavaScript (35–50)
    {
        question: "Which keyword declares a variable?",
        options: ["var", "let", "const", "All"],
        answer: "All"
    },
    {
        question: "Which method selects element by id?",
        options: ["getElementById", "querySelector", "getElement", "selectId"],
        answer: "getElementById"
    },
    {
        question: "Which method selects all elements?",
        options: ["querySelectorAll", "getAll", "selectAll", "getElements"],
        answer: "querySelectorAll"
    },
    {
        question: "Which event occurs on click?",
        options: ["onhover", "onclick", "onchange", "onpress"],
        answer: "onclick"
    },
    {
        question: "Which function prints in console?",
        options: ["print()", "console.log()", "log()", "echo()"],
        answer: "console.log()"
    },
    {
        question: "Which operator checks equality?",
        options: ["==", "===", "=", "!="],
        answer: "==="
    },
    {
        question: "Which loop runs at least once?",
        options: ["for", "while", "do-while", "foreach"],
        answer: "do-while"
    },
    {
        question: "Which array method adds element?",
        options: ["push()", "add()", "append()", "insert()"],
        answer: "push()"
    },
    {
        question: "Which array method removes last element?",
        options: ["pop()", "remove()", "delete()", "shift()"],
        answer: "pop()"
    },
    {
        question: "Which keyword is used for function?",
        options: ["func", "function", "define", "method"],
        answer: "function"
    },
    {
        question: "Which method converts JSON to object?",
        options: ["JSON.parse()", "JSON.stringify()", "parseJSON()", "toObject()"],
        answer: "JSON.parse()"
    },
    {
        question: "Which method converts object to JSON?",
        options: ["JSON.stringify()", "JSON.parse()", "toJSON()", "convert()"],
        answer: "JSON.stringify()"
    },
    {
        question: "Which keyword is constant?",
        options: ["var", "let", "const", "static"],
        answer: "const"
    },
    {
        question: "Which symbol is used for comments?",
        options: ["//", "/* */", "#", "Both"],
        answer: "Both"
    },
    {
        question: "Which method delays execution?",
        options: ["setTimeout()", "delay()", "wait()", "pause()"],
        answer: "setTimeout()"
    },
    {
        question: "Which method repeats execution?",
        options: ["setInterval()", "repeat()", "loop()", "setLoop()"],
        answer: "setInterval()"
    }
];