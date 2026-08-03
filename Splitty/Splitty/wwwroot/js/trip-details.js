var expenseModal = null;

window.addEventListener('DOMContentLoaded', () => {
    expenseModal = new bootstrap.Modal(document.getElementById('addExpenseModal'));

    var uploadReceiptModal = document.getElementById('uploadReceiptModal');
    if (uploadReceiptModal) {
        uploadReceiptModal.addEventListener('show.bs.modal', (event) => {
            var button = event.relatedTarget;
            var expenseId = button ? button.getAttribute('data-expense-id') : null;
            var select = uploadReceiptModal.querySelector('select[name="expenseId"]');
            if (select && expenseId) {
                select.value = expenseId;
            }
        });
    }

    var expenseForm = document.getElementById('expenseForm');
    var splitEqualRadio = document.getElementById('splitEqual');
    var splitCustomRadio = document.getElementById('splitCustom');
    var customAmountsSection = document.getElementById('customAmountsSection');

    function updateSplitVisibility() {
        if (splitCustomRadio && splitCustomRadio.checked) {
            customAmountsSection.classList.remove('d-none');
        } else {
            customAmountsSection.classList.add('d-none');
        }
    }

    if (splitEqualRadio && splitCustomRadio && customAmountsSection) {
        splitEqualRadio.addEventListener('change', updateSplitVisibility);
        splitCustomRadio.addEventListener('change', updateSplitVisibility);
        updateSplitVisibility();
    }

    if (expenseForm) {
        expenseForm.addEventListener('submit', (event) => {
            if (splitEqualRadio && splitEqualRadio.checked) {
                applyEqualSplit(expenseForm);
            }
        });
    }
});

function applyEqualSplit(form) {
    var totalInput = document.getElementById('totalAmount');
    var total = parseFloat(totalInput.value);
    var memberInputs = Array.from(form.querySelectorAll('input[name^="memberAmounts"]'));

    if (!total || total <= 0 || memberInputs.length === 0) {
        return;
    }

    var totalCents = Math.round(total * 100);
    var baseCents = Math.floor(totalCents / memberInputs.length);
    var remainderCents = totalCents - (baseCents * memberInputs.length);

    memberInputs.forEach((input, index) => {
        var cents = baseCents + (index < remainderCents ? 1 : 0);
        input.value = (cents / 100).toFixed(2);
    });
}

function openExpenseModal() {
    if (expenseModal) {
        expenseModal.show();
    }
}

function closeExpenseModal() {
    if (expenseModal) {
        expenseModal.hide();
    }
}

function validateAndSubmit() {
    var checkboxes = document.querySelectorAll('.split-checkbox')
    var errorMessage = document.getElementById('checkboxError');
    var form = document.getElementById('expenseForm');
    var isChecked = false;

    checkboxes.forEach(box => {
        if (box.checked) {
            isChecked = true;
        }
    });

    if (!isChecked) {
        errorMessage.classList.remove('d-none');
        return
    }
    else {
        errorMessage.classList.add('d-none');
    }


    if (form.checkValidity()) {
        form.submit();
    }
    else {
        form.reportValidity();    }
}