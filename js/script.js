$(document).ready(function () {
	
	//Mobile Menu
	$('.close-btn').click(function(){
		$('.menu-area').slideToggle();
		$('.close-btn').toggleClass('close-that');
		$('body').toggleClass('hide-body');
	});

});