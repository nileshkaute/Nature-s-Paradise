// Check if user has visited before - IMMEDIATELY on page load
const hasVisited = sessionStorage.getItem('hasVisited');
const lock = document.querySelector('.lock');
const curtain = document.querySelector('.curtain');

// IMMEDIATELY hide curtain if already visited
if (hasVisited) {
  curtain.style.display = 'none';
} else {
  // First visit - mark as visited and show loader
  sessionStorage.setItem('hasVisited', 'true');
  
  lock.addEventListener('click', () => {
    // Add shake animation
    lock.classList.add("shake"); 
    
    // After shake completes, change to unlocked icon
    setTimeout(() => {
      lock.textContent = "🔓"; 
      
      // Then open the curtain
      setTimeout(() => {
        curtain.classList.add('open'); 
        
        // Hide the lock after curtain opens
        setTimeout(() => {
          lock.style.display = "none"; 
          curtain.style.pointerEvents = "none";
        }, 1000);
      }, 800);
    }, 400);
  });

  // Remove shake class after animation completes
  lock.addEventListener('animationend', () => {
    lock.classList.remove("shake");
  });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

