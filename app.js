const WHATSAPP_NUMBER = '1234567890'; // Replace with your WhatsApp number (country code + number, no +)

let currentDevices = 1;

const PRICING = {
  1: { '3m': '$24', '6m': '$38', '12m': '$59' },
  2: { '3m': '$39', '6m': '$59', '12m': '$89' }
};

function setDevices(count) {
  currentDevices = count;
  document.getElementById('price-3m').textContent = PRICING[count]['3m'];
  document.getElementById('price-6m').textContent = PRICING[count]['6m'];
  document.getElementById('price-12m').textContent = PRICING[count]['12m'];

  const btn1 = document.getElementById('btn-1dev');
  const btn2 = document.getElementById('btn-2dev');

  if (count === 1) {
    btn1.className = 'rounded-lg bg-cyan-500 px-5 py-2 text-sm font-bold text-slate-950 transition';
    btn2.className = 'rounded-lg px-5 py-2 text-sm font-semibold text-slate-300 hover:text-white transition';
  } else {
    btn2.className = 'rounded-lg bg-cyan-500 px-5 py-2 text-sm font-bold text-slate-950 transition';
    btn1.className = 'rounded-lg px-5 py-2 text-sm font-semibold text-slate-300 hover:text-white transition';
  }
}

function updateWhatsAppLink() {
  const plan = document.getElementById('modal-plan').value;
  const device = document.getElementById('modal-device').value;
  const msg = `Hi! I'm interested in: ${plan} for ${device}. Please send setup details.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  document.getElementById('whatsapp-link').setAttribute('href', url);
}

function openOrderModal(planName, deviceCountLabel) {
  const modal = document.getElementById('order-modal');
  document.getElementById('modal-plan').value = `${planName} (${deviceCountLabel})`;
  updateWhatsAppLink();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeOrderModal() {
  const modal = document.getElementById('order-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

document.getElementById('modal-device').addEventListener('change', updateWhatsAppLink);
document.getElementById('order-modal').addEventListener('click', (e) => {
  if (e.target.id === 'order-modal') closeOrderModal();
});
