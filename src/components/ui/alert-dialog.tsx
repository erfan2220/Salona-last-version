import Swal from 'sweetalert2';

export const Alert = Swal.mixin({
  confirmButtonText: 'متوجه شدم',
  background: '#F5DFFF',
  confirmButtonColor: 'hsl(var(--primary))',
  cancelButtonText: 'خیر',
  didOpen: (popup) => {
    popup.setAttribute('tabindex', '1');
    if (popup.parentElement) popup.parentElement.style.pointerEvents = 'auto';
  },
});
