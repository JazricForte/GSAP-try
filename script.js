const boxes =[
    { key: ".orangeBox", value: [360, 100] },
    { key: ".blueBox", value: [-360, -100] },
    { key: ".yellowBox", value: [360, 0] }
]

function animateBox() { 
    for(let i = 0; i <=2; i++) {
        let j = 0;
        let y;
        if (i <= 1) {
            y = 0;
        }
        else {
            y = -100;
    }
        for (j; j < 1; j++) {
            
        gsap.to(boxes[i].key, { rotation: (boxes[i].value[j]), x: (boxes[i].value[j+1]), y: y, duration: 1 });
        console.log("i =" + i + ", " + boxes[i].key, boxes[i].value[j], boxes[i].value[j]);
        }
        j = 0;
    }
//   gsap.to(boxes[0], { rotation: right[0], x: right[1], duration: 1 });
//   gsap.to(boxes[1], { rotation: left[0], x: left[1], duration: 1 });
//   gsap.to(boxes[2], { rotation: up[0], y: up[1], duration: 1 });
}

function animateBoxBack() {
  for(let i = 0; i <=2; i++) {
        let j = 0;
        const y = (i <= 1) ? 0 : -100;
        for (j; j < 1; j++) {
            
        gsap.to(boxes[i].key, { rotation: ((boxes[i].value[j])-(boxes[i].value[j])), x: ((boxes[i].value[j+1])-(boxes[i].value[j+1])), y: (y-y), duration: 1 });
        console.log("REVERSED: i =" + i + ", " + boxes[i].key, boxes[i].value[j], boxes[i].value[j]);
        }
        j = 0;
    }
}

const animateBtn = document.querySelector('.animateBtn');
const animateBackBtn = document.querySelector('.animateBack');

if (animateBtn) animateBtn.addEventListener('click', animateBox);
if (animateBackBtn) animateBackBtn.addEventListener('click', animateBoxBack);
