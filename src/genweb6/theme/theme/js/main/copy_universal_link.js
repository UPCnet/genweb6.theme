$(document).ready(function(){

    $('#copy-universal-link').tooltip({
      animated: 'fade',
      placement: 'bottom',
      trigger: 'click',
    });

    // Copia l'adreça sense moure el focus del botó i anuncia la confirmació
    // («Copiat!») a la regió role=status del bloc de compartir.
    $('#copy-universal-link').on('click', function(event){
        event.preventDefault();

        var $button = $(this);
        var url = $button.attr('data-url');
        var message = $button.attr('data-bs-title') || '';
        var $status = $button.closest('#social_tags').find('.social-tags-status');

        function announce() {
            // Es buida i es torna a omplir perquè s'anunciï també en repetir.
            $status.text('');
            setTimeout(function(){ $status.text(message); }, 100);
            setTimeout(function(){ $button.tooltip('hide'); }, 2000);
        }

        function fallbackCopy() {
            // Navegadors sense Clipboard API (o http): còpia antiga amb un camp
            // temporal; després es torna el focus al botó.
            var $temp = $('<textarea readonly class="visually-hidden"></textarea>');
            $('body').append($temp);
            $temp.val(url).trigger('select');
            document.execCommand('copy');
            $temp.remove();
            $button.trigger('focus');
            announce();
        }

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(url).then(announce, fallbackCopy);
        } else {
            fallbackCopy();
        }

        return false;
    });

});
