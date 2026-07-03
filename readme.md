Parsing

Parsing ek process hai jisme browser HTML aur CSS code ko read aur smajhata hai. Browser source code ko analyze karke uski structure aur meaning identify karta hai taaki webpage ko render kiya ja sake.

---

Tokenization

Tokenization parsing ka pehla step hota hai. Isme browser HTML code ko chhote-chhote meaningful parts (tokens / Packets) me divide karta hai. Ye tokens tags, attributes aur text content ko darsahte hai.

---

DOM Tree (Document Object Model)

DOM Tree HTML document ka tree-like representation hota hai. HTML ke har element ko ek node ki tarah represent kiya jata hai aur parent-child relationship maintain ki jati hai. JavaScript isi DOM ke through webpage ko access aur modify karti hai.

---

CSSOM Tree (CSS Object Model)

CSSOM Tree browser dvara CSS ko parse karke banayi jati hai. Isme webpage ke sabhi styling rules aur unke relationships store hote hai. Browser CSSOM ka use elements par styles apply karne ke liye karta hai.

---

Render Tree

Render Tree DOM Tree aur CSSOM Tree ko combine karke banayi jati hai. Is tree me sirf wahi elements hote hai jo screen par visible hote hai. Browser isi Render Tree ka use layout calculate karne aur page paint karne ke liye karta hai.

---

Event Bubbling

Event Bubbling ek event propagation mechanism hai jisme event sabse pehle target element par trigger hota hai aur phir uske parent elements ki taraf move karta hai. Is process me event inner element se outer elements tak travel karta hai.

---

Event Capturing

Event Capturing event propagation ka doosra phase hai. Isme event sabse outer element se start hota hai aur target element tak pahunchta hai. Yeh Event Bubbling ke opposite direction me kaam karta hai.

---

Event Delegation

Event Delegation ek technique hai jisme multiple child elements par alag-alag event listeners lagane ke bajay parent element par ek single event listener lagaya jata hai. Yeh Event Bubbling ka use karke child elements ke events ko handle karta hai. Isse memory usage kam hoti hai aur performance improve hoti hai.

---

Complete Flow

HTML → Parsing → Tokenization → DOM Tree

CSS → Parsing → CSSOM Tree

DOM Tree + CSSOM Tree → Render Tree → Layout → Paint

Events → Capturing Phase → Target Element → Bubbling Phase

Event Delegation → Parent Listener + Event Bubbling
