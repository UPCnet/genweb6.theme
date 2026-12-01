/*  INICIO header.js */

function checkNavbar() {
    if($('#portal-globalnav').outerWidth(true) >= $('#portal-navbar').outerWidth(true)){
        $('#header').addClass('mobile');
    }
}

$(document).ready(function(){

    var btt_offset = 1;

    $(window).scroll(function() {
        if($(this).scrollTop() > btt_offset){
            $('#header').addClass('shink');
            $('#hero').addClass('shink');
        }else{
            $('#header').removeClass('shink');
            $('#hero').removeClass('shink');
        }
    });

    $(window).resize(function() {
        checkNavbar();
    });

    checkNavbar();

    // Plone crea un <ul> vacío al iniciar pat-livesearch; usamos el del template.
    $('form.pat-livesearch').each(function () {
        var $form = $(this);
        var $keep = $form.nextAll('ul.livesearch-results[id]').first();
        $form.nextAll('ul.livesearch-results').not($keep).remove();
        var pattern = $form.data('pattern-livesearch');
        if (pattern && $keep.length) {
            pattern.$results = $keep;
        }
    });

    $('#portal-navbar-mobile nav.navbar li.has_subtree label').on('click', function(){
        $(this).closest('li.has_subtree').toggleClass('open');
    });

    var btt_duration = 300;

    // Botó «baixa al contingut» del hero a pantalla completa: fa scroll i porta
    // el focus al contingut principal (si no, el focus es quedava al botó).
    $('#hero .down-hero').on('click', function(event){
        event.preventDefault();
        var main = document.getElementById('main-container');
        $('html, body').stop().animate(
            {scrollTop: $('#hero')[0].scrollHeight}, btt_duration
        ).promise().done(function(){
            if (main) {
                if (!main.hasAttribute('tabindex')) {
                    main.setAttribute('tabindex', '-1');
                }
                main.focus({preventScroll: true});
            }
        });
    });
});

/*  FIN header.js */
