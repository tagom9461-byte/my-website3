$(function () {
    let scrollPosition = 0;

    function setActiveSection() {
        const scrollTop = $(window).scrollTop();
        const winH = $(window).height();
        const baseLine = scrollTop + winH * 0.3;

        if (scrollTop > 0 && $(window).width() > 768) {
            $("header").addClass("on");
        } else {
            $("header").removeClass("on");
        }

        if (baseLine >= $("#contact").offset().top) {
            $("#contact").addClass("on").siblings().removeClass("on");
            $(".gnb li").eq(5).addClass("on").siblings().removeClass("on");
        } else if (baseLine >= $("#video").offset().top) {
            $("#video").addClass("on").siblings().removeClass("on");
            $(".gnb li").eq(4).addClass("on").siblings().removeClass("on");
        } else if (baseLine >= $("#web").offset().top) {
            $("#web").addClass("on").siblings().removeClass("on");
            $(".gnb li").eq(3).addClass("on").siblings().removeClass("on");
        } else if (baseLine >= $("#design").offset().top) {
            $("#design").addClass("on").siblings().removeClass("on");
            $(".gnb li").eq(2).addClass("on").siblings().removeClass("on");
        } else if (baseLine >= $("#about").offset().top) {
            $("#about").addClass("on").siblings().removeClass("on");
            $(".gnb li").eq(1).addClass("on").siblings().removeClass("on");
        } else {
            $("#home").addClass("on").siblings().removeClass("on");
            $(".gnb li").eq(0).addClass("on").siblings().removeClass("on");
        }
    }

    setActiveSection();

    $(window).on("scroll", function () {
        setActiveSection();
    });

    $(".gnb li").on("click", function () {
        $(this).addClass("on").siblings().removeClass("on");
        $(".ham-btn").removeClass("on");
        $(".gnb").removeClass("on");
        $(".nav-bg").removeClass("on");
    });

    $(".dark").on("click", function () {
        $(this).toggleClass("on");
        $("body").toggleClass("on");
    });

    $(".ham-btn").on("click", function () {
        $(this).toggleClass("on");
        $(".gnb").toggleClass("on");
        $(".nav-bg").toggleClass("on");
    });

    $(".nav-bg").on("click", function () {
        $(".ham-btn").removeClass("on");
        $(".gnb").removeClass("on");
        $(".nav-bg").removeClass("on");
    });
    /* 디자인 모달 이미지 슬라이드 만들기 */
    $('.modal[id^="design-modal-"] .modal-thumb').each(function () {
        const $thumb = $(this);
        const $images = $thumb.children('img');

    // 이미지가 없는 경우 처리하지 않음
        if ($images.length === 0) return;

    // 첫 번째 이미지만 표시
        $images.removeClass('active');
        $images.eq(0).addClass('active');

    // 화살표와 이미지 번호 자동 생성
        $thumb.append(`
            <button
                type="button"
                class="image-slide-btn image-slide-prev"
                aria-label="이전 이미지"
            >
                <i class="fa-solid fa-chevron-left"></i>
            </button>

            <button
                type="button"
                class="image-slide-btn image-slide-next"
                aria-label="다음 이미지"
            >
                <i class="fa-solid fa-chevron-right"></i>
            </button>
            
            <span class="image-slide-count">
                <strong>1</strong> / ${$images.length}
            </span>
        `);

        // 이미지가 한 장이면 컨트롤 숨기기
        if ($images.length === 1) {
            $thumb.addClass('single-image');
        }
    });

    /* 이미지 변경 함수 */
    function changeModalImage($thumb, direction) {
        const $images = $thumb.children('img');
        const $currentImage = $images.filter('.active');

        let currentIndex = $images.index($currentImage);
        let nextIndex = currentIndex + direction;

        // 마지막 사진에서 다음을 누르면 첫 사진으로
        if (nextIndex >= $images.length) {
            nextIndex = 0;
        }

        // 첫 사진에서 이전을 누르면 마지막 사진으로
        if (nextIndex < 0) {
            nextIndex = $images.length - 1;
        }

        $images.removeClass('active');
        $images.eq(nextIndex).addClass('active');

        $thumb
            .find('.image-slide-count strong')
            .text(nextIndex + 1);
    }

    /* 이전 이미지 */
    $(document).on('click', '.image-slide-prev', function (event) {
        event.preventDefault();
        event.stopPropagation();

        const $thumb = $(this).closest('.modal-thumb');
        changeModalImage($thumb, -1);
    });

    /* 다음 이미지 */
    $(document).on('click', '.image-slide-next', function (event) {
        event.preventDefault();
        event.stopPropagation();

        const $thumb = $(this).closest('.modal-thumb');
        changeModalImage($thumb, 1);
    });
    $(document).on('keydown', function (event) {
        const $openedModal = $('.modal[id^="design-modal-"]').filter(function () {
            return $(this).css('display') !== 'none';
        });

        if (!$openedModal.length) return;

        const $thumb = $openedModal.find('.modal-thumb');

        if (event.key === 'ArrowLeft') {
            changeModalImage($thumb, -1);
        }

        if (event.key === 'ArrowRight') {
            changeModalImage($thumb, 1);
        }
    });
    /* View Details 버튼으로만 모달 열기 */
    $(document).on("click", ".modal-open-btn", function (e) {
        e.preventDefault();
        e.stopPropagation();

        const modalId = $(this).attr("data-modal");
        if (!modalId) return;

        scrollPosition = $(window).scrollTop();

        $("html").css("scroll-behavior", "auto");

        $("body").css({
            position: "fixed",
            width: "100%",
            left: "0",
            top: -scrollPosition + "px",
            overflow: "hidden"
        });

        $("#" + modalId).css("display", "flex");
    });

    /* 모달 닫기 */
    $(".close").on("click", function () {
        $(".modal").css("display", "none");

        $("body").css({
            position: "",
            width: "",
            left: "",
            top: "",
            overflow: ""
        });

        $(window).scrollTop(scrollPosition);
        $("html").css("scroll-behavior", "");
    });

    $(".modal").on("click", function (event) {
        if ($(event.target).hasClass("modal")) {
            $(".modal").css("display", "none");

            $("body").css({
                position: "",
                width: "",
                left: "",
                top: "",
                overflow: ""
            });

            $(window).scrollTop(scrollPosition);
            $("html").css("scroll-behavior", "");
        }
    });
});