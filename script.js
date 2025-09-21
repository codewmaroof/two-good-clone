//  locomotive js 
// const scroll = new LocomotiveScroll({
//     el: document.querySelector('main'),
//     smooth: true
// });

function locomotiveAnimation(){
   gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("main"),
  smooth: true
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the "main" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy("main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector("main").style.transform ? "transform" : "fixed"
});


 



// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();

}
locomotiveAnimation()
function loadinganimation(){
     gsap.from(".page1 > h1",{
    y:100,
    opacity:0,
    delay:0.5,
    duration:0.8,
    stagger:0.3
 })

 gsap.from("img",{
    y:30,
    opacity:0,
    delay:1.2,
     

 })


}
loadinganimation()
 var menu = document.querySelector(".ri-menu-line")
var blackoutpage = document.querySelector(".black-out")
var nav = document.querySelector("nav")
var a = document.querySelector("a")
var icon = document.querySelector("nav .right i")
 
 
var found =0
function menuanimation(){

menu.addEventListener("click", function() {
     
    if (found==0) 
      {
        blackoutpage.style.display = "flex";
         nav.style.color = "white"
         icon.style.color = "black"
         a.style.color= "white"
         
        gsap.to('.black-out',{
        y:712,
        delay:0,
        duration:1
      })
      found=1;

    } 
    else 
      {
          nav.style.color = "black"
      gsap.to('.black-out',{
        y:-110,
        delay:0,
        duration:0.4
        })

        found = 0
         
    }
});

}
menuanimation()
 
 