// Pesan bantuan ke tim admin lab. Nama fungsi belum ada di RTM.
// SEMENTARA: pesan tidak dikirim ke mana pun. Backend nanti yang mengirim email/menyimpannya.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function kirimPesanBantuan(message) {
  await wait(500);
  return { ok: true, topic: message.topic };
}
