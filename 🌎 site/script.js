document.onreadystatechange = function() {
    $(".icon").on({
        mouseenter() {
            $(this).addClass("animated"); 
        },
        animationend() {
            $(this).removeClass("animated");  
        },
    });

    const d = new Date();
    let hour = d.getHours();
    if (hour >= 6 && hour < 18) {
        document.getElementById('container_avatar').style.backgroundImage="url(assets/avatar_day.png)";
    }
}