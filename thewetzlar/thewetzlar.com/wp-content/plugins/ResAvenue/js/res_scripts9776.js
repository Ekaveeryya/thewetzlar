/******************************************/
/***** FOR RESPONSIVE ******/
/******************************************/

function addMore() {
    id = parseInt(document.getElementById('lastRow').value);
    var productType = document.getElementById('cmbProductType'+id).value;
    if(productType == "") {
        alert("Cannot add more Products unless previous product value is selected!!!");
        return;
    }
    if (id == 11) {
        alert("Cannot add more than 12 Products!!!");
        return;
    }
    dispid = id + 1;
    document.getElementById('removeLink' + id).style.display = 'none';
    document.getElementById('tr' + dispid).style.display = '';
    document.getElementById('hdnProduct' + dispid).value = 1;
    document.getElementById('removeLink' + dispid).style.display = '';
    document.getElementById('lastRow').value = dispid;
}


function retStr() {
	var listWidth = [];
	jQuery('.rb-right-parent >div').each(function () {
		listWidth.push(jQuery(this).outerWidth());
	});
	var sum = listWidth.reduce(add, 0);

	function add(a, b) {
		return a + b;
	}
	return sum;
}

/* ==FOR CONTROLS MAX-WIDTH ADJUSTMENT SHOW-HIDE (Property/Child/Coupon Field)==*/
jQuery(window).on('load', function () {
	if (jQuery('.rb-wrapper').outerWidth() < 1000) {
		jQuery('.rb-wrapper').addClass('vertical');
	} else {
		if (jQuery(window).width() > 991.98) {
			if (jQuery('.rb-left-parent>div').length < 3) {
				jQuery('.rb-left-parent>div').css('max-width', '50%');
			}
			var pwid = retStr();
			jQuery('.rb-right-parent').css('width', pwid);
			jQuery('.rb-left-parent').css('width', jQuery('.rb-container').outerWidth() - pwid)
		}

		if (jQuery(window).width() < 575.98) {
			if (jQuery('.child').length == 0) {
				jQuery('.room,.adult').css('max-width', '50%');
			}
		}
	}
});

/******************************************/
/***** Mandatory to add below script ******/
/******************************************/

(function (jQuery) {
	
	/* Form Validation */
	jQuery('#resBooking').on('submit', function () {
		var arrDate = jQuery("input[name=arrDate]").val();
		var depDate = jQuery("input[name=depDate]").val();
		var roomNo = jQuery("select[name=roomNo]").val();
		var adult_1 = jQuery("select[name=adult_1]").val();
		var child_1 = jQuery("select[name=child_1]").val();

		var res = true;
		if (arrDate == '') {
			jQuery("input[name=arrDate]").parent().addClass("error-required");
			res = false;
		} else {
			jQuery("input[name=arrDate]").parent().removeClass("error-required");
		}
		if (depDate == '') {
			jQuery("input[name=depDate]").parent().addClass("error-required");
			res = false;
		} else {
			jQuery("input[name=depDate]").parent().removeClass("error-required");
		}
		if (roomNo == '') {
			jQuery("select[name=roomNo]").parent().addClass("error-required");
			res = false;
		} else {
			jQuery("select[name=roomNo]").parent().removeClass("error-required");
		}
		if (adult_1 == '') {
			jQuery("select[name=adult_1]").parent().addClass("error-required");
			res = false;
		} else {
			jQuery("select[name=adult_1]").parent().removeClass("error-required");
		}
		if (child_1 == '') {
			jQuery("select[name=child_1]").parent().addClass("error-required");
			res = false;
		} else {
			jQuery("select[name=child_1]").parent().removeClass("error-required");
		}

		if (jQuery("select[name=regCode]").length) {
			var regCode = jQuery("select[name=regCode]").val();
			if (regCode == '') {
				jQuery("select[name=regCode]").parent().addClass("error-required");
				res = false;
			} else {
				jQuery("select[name=regCode]").parent().removeClass("error-required");
			}
		}

		return res;
	});

	var nowTemp = new Date();
	var now = new Date(nowTemp.getFullYear(), nowTemp.getMonth(), nowTemp.getDate(), 0, 0, 0, 0);

	var checkin = jQuery('#arrDate').datepicker({
		minDate: 0,
		dateFormat: 'dd/mm/yy',
		onRender: function (date) {
			return date.valueOf() < now.valueOf() ? 'disabled' : '';
		}
	}).on('changeDate', function (ev) {
		if (ev.date.valueOf() >= checkout.date.valueOf()) {
			var newDate = new Date(ev.date)
			newDate.setDate(newDate.getDate() + 1);
			checkout.setValue(newDate);
		}
		checkout.fill();
		checkin.hide();
		getDateString('arrDate', 'arr_date');
		getDateString('depDate', 'dep_date');
		jQuery('#depDate')[0].focus();
	}).data('datepicker');

	var checkout = jQuery('#depDate').datepicker({
		onRender: function (date) {
			return date.valueOf() <= checkin.date.valueOf() ? 'disabled' : '';
		}
	}).on('changeDate', function (ev) {
		checkout.hide();
		getDateString('depDate', 'dep_date');
	}).data('datepicker');

	function getDateString(inputId, outId){
		var depdate = jQuery('#'+inputId).val();
        depdate = depdate.split("/");
        jQuery('#'+outId).val(depdate[0]+depdate[1]+depdate[2]);
	}

})(jQuery);
