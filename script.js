const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function circleMouseFollower(xScale ,  yScale) {
    window.addEventListener("mousemove" , function (dets){
        document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px , ${dets.clientY}px) scale(${xScale}, ${yScale})`;
    });
}

function firstPageAnim(){
    var t1 = gsap.timeline();

    t1.from("#nav", {
        y:'-10',
        opacity : 0,
        duration : 1.5,
        ease : Expo.easeInOut
    })
    .to(".boundingelem", {
        y:0,
        duration : 2,
        delay : -1,
        stagger : .2,
        ease : Expo.easeInOut
    }).from("#herofooter", {
        y:-10,
        opacity: 0,
        duration: 1.5,
        delay : -1,
        ease : Expo.easeInOut
    })

}


var timeOut;

function circleChaptaKro(){
    

    var xScale = 1;
    var yScale = 1;

    var xPrev = 0 ;
    var yPrev = 0 ; 
    
    window.addEventListener("mousemove", function(dets){
        clearTimeout(timeOut);
        xScale=gsap.utils.clamp(.8, 1.2, dets.clientX - xPrev);
        yScale=gsap.utils.clamp(.8, 1.2, dets.clientY - yPrev);

        xPrev = dets.clientX;
        yPrev = dets.clientY;

        circleMouseFollower(xScale , yScale);

        timeOut = setTimeout(function(){
            document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${1},${1})`;
        },100);

    });

}


function imageRotator(){
    document.querySelectorAll(".elem").forEach(function(elem) {
        var rotate = 0;
        var diffrot = 0;



       elem.addEventListener("mousemove", function(dets){

            var diff = dets.clientY - elem.getBoundingClientRect().top;
            diffrot = dets.clientX - rotate;
            rotate = dets.clientX;

            gsap.to(elem.querySelector("img"), {
                opacity : 1,
                ease: Power3,
                top: diff,
                left : dets.clientX,
                rotate : gsap.utils.clamp(-20,20,diffrot*.5)
            });
       }); 

        elem.addEventListener("mouseleave", function(dets){
            gsap.to(elem.querySelector("img"), {
                opacity : 0,
                ease: Power3,
                duration : 0.5
            });
       }); 
    });
 };

circleMouseFollower();
firstPageAnim();
circleChaptaKro();
imageRotator();

