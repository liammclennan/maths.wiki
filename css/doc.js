<script src="css/jquery.min.js"></script>
<script>
$(function() {
    $('body').append('<a href="#" class="back-to-top">Back to Top</a>');
});
</script>
<script>
(function () {

    var lastRefresh = new Date();
    setInterval(function () {
        $.getJSON('http://localhost:1337', function (data) {
            if (new Date(data.lastChange) > new Date(lastRefresh.getTime() + 2000)) {
                window.location.reload();
            }
        });
    }, 2000);
})();
</script>
