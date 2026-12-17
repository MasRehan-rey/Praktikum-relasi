import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ConfirmDialog from '@/components/ConfirmDialog';
import CustomButton from '@/components/CustomButton';
import EmptyState from '@/components/EmptyState';
import InteractionForm from '@/components/InteractionForm';
import InteractionTimeline from '@/components/InteractionTimeline';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import ProfileImage from '@/components/ProfileImage';
import { BAYANGAN, JARAK, RADIUS, UKURAN_IKON } from '@/constants/warna';
import { formatTanggalLahir } from '@/data/kontak';
import { useRelasi } from '@/hooks/useRelasi';

/**
 * Menampilkan satu baris informasi detail kontak dengan ikon dan label.
 */
function BarisDetail({ ikon, label, nilai, terakhir = false, styles, warna }) {
  return (
    <View style={[styles.barisDetail, !terakhir && styles.barisBergaris]}>
      <View style={styles.lingkaranIkon}>
        <Ionicons name={ikon} size={UKURAN_IKON.md} color={warna.utama} />
      </View>
      <View style={styles.wadahNilai}>
        <Text style={styles.labelDetail}>{label}</Text>
        <Text style={styles.nilaiDetail}>{nilai || 'Belum diisi'}</Text>
      </View>
    </View>
  );
}

/**
 * Halaman Detail Kontak lengkap dengan Quick Actions, Birthday, Catatan Pribadi,
 * Interaction History Timeline, Edit, dan Hapus Kontak.
 */
export default function DetailKontakScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const {
    ambilKontakById,
    ambilRiwayatKontak,
    toggleFavorit,
    hapusKontak,
    perbaruiCatatan,
    tambahInteraksi,
    ubahInteraksi,
    hapusInteraksi,
    sinkronkanDetailDariApi,
    warna,
  } = useRelasi();

  const kontakLokal = ambilKontakById(id);
  const [kontakApi, setKontakApi] = useState(null);
  const [memuatDetail, setMemuatDetail] = useState(false);
  const [pesanErrorDetail, setPesanErrorDetail] = useState('');

  const kontak = kontakLokal || kontakApi;

  const muatDetail = useCallback(async () => {
    const idStr = String(id ?? '');
    if (!/^\d+$/.test(idStr)) {
      return;
    }

    if (!kontakLokal) {
      setMemuatDetail(true);
    }
    setPesanErrorDetail('');
    try {
      const hasil = await sinkronkanDetailDariApi(idStr);
      if (hasil) {
        setKontakApi(hasil);
      }
    } catch (galat) {
      if (!kontakLokal) {
        setPesanErrorDetail(galat?.message || 'Gagal memuat detail kontak.');
      }
    } finally {
      setMemuatDetail(false);
    }
  }, [id, kontakLokal, sinkronkanDetailDariApi]);

  useEffect(() => {
    muatDetail();
  }, [id]);

  const riwayat = useMemo(
    () => (kontak ? ambilRiwayatKontak(kontak.id) : []),
    [kontak, ambilRiwayatKontak]
  );

  const styles = useMemo(() => buatGaya(warna), [warna]);

  const [sedangEditCatatan, setSedangEditCatatan] = useState(false);
  const [catatanDraft, setCatatanDraft] = useState(kontak?.notes || '');
  const [tampilDialogHapus, setTampilDialogHapus] = useState(false);

  const [tampilFormInteraksi, setTampilFormInteraksi] = useState(false);
  const [interaksiDiedit, setInteraksiDiedit] = useState(null);
  const [jenisInteraksiDefault, setJenisInteraksiDefault] =
    useState('Phone Call');
  const [interaksiDihapus, setInteraksiDihapus] = useState(null);
  const [konfirmasiCatatAksi, setKonfirmasiCatatAksi] = useState(null);

  useEffect(() => {
    setCatatanDraft(kontak?.notes || '');
  }, [kontak?.notes]);

  const kembali = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  const jalankanTelepon = async () => {
    const nomorMentah = String(kontak?.phone || '').trim();
    const nomorBersih = nomorMentah.replace(/[^\d+]/g, '');
    const hanyaDigit = nomorBersih.replace(/\D/g, '');

    if (hanyaDigit.length < 7) {
      Alert.alert(
        'Nomor Tidak Valid',
        'Nomor telepon kontak ini belum tersedia atau tidak valid.'
      );
      return;
    }

    const url = `tel:${nomorBersih}`;
    try {
      const didukung = await Linking.canOpenURL(url);
      if (!didukung) {
        Alert.alert(
          'Tidak Didukung',
          'Perangkat tidak dapat membuka aplikasi telepon.'
        );
        return;
      }
      await Linking.openURL(url);
      setKonfirmasiCatatAksi('Phone Call');
    } catch {
      Alert.alert('Gagal', 'Tidak dapat membuka aplikasi telepon.');
    }
  };

  const jalankanWhatsApp = async () => {
    const nomorMentah = String(kontak?.phone || '').trim();
    let digit = nomorMentah.replace(/\D/g, '');

    if (digit.length < 7) {
      Alert.alert(
        'Nomor Tidak Valid',
        'Nomor telepon kontak ini belum valid untuk WhatsApp.'
      );
      return;
    }

    if (digit.startsWith('0')) {
      digit = `62${digit.slice(1)}`;
    }

    const url = `https://wa.me/${digit}`;
    try {
      await Linking.openURL(url);
      setKonfirmasiCatatAksi('WhatsApp');
    } catch {
      Alert.alert('Gagal', 'Tidak dapat membuka WhatsApp pada perangkat ini.');
    }
  };

  const jalankanEmail = async () => {
    const alamatEmail = String(kontak?.email || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(alamatEmail)) {
      Alert.alert(
        'Email Tidak Valid',
        'Alamat email kontak ini kosong atau tidak valid.'
      );
      return;
    }

    const url = `mailto:${alamatEmail}`;
    try {
      const didukung = await Linking.canOpenURL(url);
      if (!didukung) {
        Alert.alert(
          'Tidak Didukung',
          'Perangkat tidak memiliki aplikasi email.'
        );
        return;
      }
      await Linking.openURL(url);
      setKonfirmasiCatatAksi('Email');
    } catch {
      Alert.alert('Gagal', 'Tidak dapat membuka aplikasi email.');
    }
  };

  const simpanCatatan = async () => {
    if (!kontak) {
      return;
    }
    await perbaruiCatatan(kontak.id, catatanDraft.trim());
    setSedangEditCatatan(false);
  };

  const konfirmasiHapus = async () => {
    if (!kontak) {
      return;
    }
    setTampilDialogHapus(false);
    await hapusKontak(kontak.id);
    kembali();
  };

  const bukaTambahInteraksi = (jenis = 'Phone Call') => {
    setInteraksiDiedit(null);
    setJenisInteraksiDefault(jenis);
    setTampilFormInteraksi(true);
  };

  const simpanInteraksi = async (data) => {
    if (!kontak) {
      return;
    }
    if (interaksiDiedit?.id) {
      await ubahInteraksi(interaksiDiedit.id, data);
    } else {
      await tambahInteraksi({
        ...data,
        contactId: String(kontak.id),
      });
    }
    setTampilFormInteraksi(false);
    setInteraksiDiedit(null);
  };

  const konfirmasiHapusInteraksi = async () => {
    if (!interaksiDihapus) {
      return;
    }
    await hapusInteraksi(interaksiDihapus.id);
    setInteraksiDihapus(null);
  };

  const nilaiUlangTahun = kontak?.birthday
    ? `${formatTanggalLahir(kontak.birthday)}${
        kontak.birthdayReminderEnabled ? ' (Pengingat Aktif)' : ''
      }`
    : 'Belum diisi';

  return (
    <SafeAreaView style={styles.layar} edges={['top', 'left', 'right']}>
      <View style={styles.bilahAtas}>
        <Pressable
          onPress={kembali}
          style={({ pressed }) => [
            styles.tombolBilah,
            pressed && styles.tombolTekan,
          ]}
        >
          <Ionicons
            name="arrow-back"
            size={UKURAN_IKON.md}
            color={warna.teks}
          />
          <Text style={styles.teksKembali}>Kembali</Text>
        </Pressable>

        <Text style={styles.judulBilah}>Detail Kontak</Text>

        {kontak ? (
          <View style={styles.aksiAtasKanan}>
            <Pressable
              onPress={() => toggleFavorit(kontak.id)}
              hitSlop={8}
              style={({ pressed }) => [
                styles.ikonAksiAtas,
                kontak.isFavorite && styles.ikonFavoritAktif,
                pressed && styles.tombolTekan,
              ]}
            >
              <Ionicons
                name={kontak.isFavorite ? 'heart' : 'heart-outline'}
                size={UKURAN_IKON.md}
                color={kontak.isFavorite ? warna.favorit : warna.teks}
              />
            </Pressable>

            <Pressable
              onPress={() => router.push(`/kontak/edit/${kontak.id}`)}
              hitSlop={8}
              style={({ pressed }) => [
                styles.ikonAksiAtas,
                pressed && styles.tombolTekan,
              ]}
            >
              <Ionicons
                name="create-outline"
                size={UKURAN_IKON.md}
                color={warna.teks}
              />
            </Pressable>
          </View>
        ) : (
          <View style={styles.penyeimbang} />
        )}
      </View>

      <ScrollView
        style={styles.gulir}
        contentContainerStyle={styles.kontenGulir}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {memuatDetail && !kontak ? (
          <LayarMemuat />
        ) : pesanErrorDetail && !kontak ? (
          <LayarError pesan={pesanErrorDetail} onCobaLagi={muatDetail} />
        ) : !kontak ? (
          <EmptyState
            tipe="empty"
            ikon="person-remove-outline"
            judul="Kontak tidak ditemukan"
            pesan="Kontak yang Anda cari mungkin sudah dihapus."
            labelAksi="Kembali"
            onAksi={kembali}
          />
        ) : (
          <>
            <View style={styles.kartuProfil}>
              <ProfileImage
                uri={kontak.image}
                firstName={kontak.firstName}
                lastName={kontak.lastName}
                ukuran="besar"
              />

              <Text style={styles.namaLengkap}>
                {kontak.firstName} {kontak.lastName}
              </Text>

              <View style={styles.barisLencana}>
                <View style={styles.lencanaJabatan}>
                  <Text style={styles.teksJabatan}>{kontak.company.title}</Text>
                </View>
                <View style={styles.lencanaKategori}>
                  <Text style={styles.teksKategori}>{kontak.category}</Text>
                </View>
              </View>

              <Text style={styles.namaPerusahaan}>{kontak.company.name}</Text>

              <View style={styles.barisAksiCepat}>
                <Pressable
                  onPress={jalankanTelepon}
                  style={({ pressed }) => [
                    styles.tombolAksiCepat,
                    pressed && styles.tombolTekan,
                  ]}
                >
                  <View style={styles.lingkaranAksiCepat}>
                    <Ionicons
                      name="call-outline"
                      size={UKURAN_IKON.md}
                      color={warna.utama}
                    />
                  </View>
                  <Text style={styles.labelAksiCepat}>Telepon</Text>
                </Pressable>

                <Pressable
                  onPress={jalankanWhatsApp}
                  style={({ pressed }) => [
                    styles.tombolAksiCepat,
                    pressed && styles.tombolTekan,
                  ]}
                >
                  <View style={[styles.lingkaranAksiCepat, styles.lingkaranWA]}>
                    <Ionicons
                      name="logo-whatsapp"
                      size={UKURAN_IKON.md}
                      color={warna.sukses}
                    />
                  </View>
                  <Text style={styles.labelAksiCepat}>WhatsApp</Text>
                </Pressable>

                <Pressable
                  onPress={jalankanEmail}
                  style={({ pressed }) => [
                    styles.tombolAksiCepat,
                    pressed && styles.tombolTekan,
                  ]}
                >
                  <View style={styles.lingkaranAksiCepat}>
                    <Ionicons
                      name="mail-outline"
                      size={UKURAN_IKON.md}
                      color={warna.utama}
                    />
                  </View>
                  <Text style={styles.labelAksiCepat}>Email</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.kartuBagian}>
              <Text style={styles.judulBagian}>Informasi Kontak</Text>

              <BarisDetail
                ikon="person-outline"
                label="Umur"
                nilai={kontak.age ? `${kontak.age} tahun` : 'Belum diisi'}
                styles={styles}
                warna={warna}
              />
              <BarisDetail
                ikon="call-outline"
                label="Nomor Telepon"
                nilai={kontak.phone}
                styles={styles}
                warna={warna}
              />
              <BarisDetail
                ikon="mail-outline"
                label="Email"
                nilai={kontak.email}
                styles={styles}
                warna={warna}
              />
              <BarisDetail
                ikon="briefcase-outline"
                label="Jabatan & Departemen"
                nilai={
                  kontak.company.department
                    ? `${kontak.company.title} • ${kontak.company.department}`
                    : kontak.company.title
                }
                styles={styles}
                warna={warna}
              />
              <BarisDetail
                ikon="business-outline"
                label="Perusahaan"
                nilai={kontak.company.name}
                styles={styles}
                warna={warna}
              />
              <BarisDetail
                ikon="school-outline"
                label="Universitas"
                nilai={kontak.university}
                styles={styles}
                warna={warna}
              />
              <BarisDetail
                ikon="location-outline"
                label="Kota & Negara"
                nilai={
                  kontak.address.country
                    ? `${kontak.address.city}, ${kontak.address.country}`
                    : kontak.address.city
                }
                styles={styles}
                warna={warna}
              />
              <BarisDetail
                ikon="gift-outline"
                label="Tanggal Lahir"
                nilai={nilaiUlangTahun}
                styles={styles}
                warna={warna}
              />
              <BarisDetail
                ikon="pricetag-outline"
                label="Kategori"
                nilai={kontak.category}
                terakhir
                styles={styles}
                warna={warna}
              />
            </View>

            <View style={styles.kartuBagian}>
              <View style={styles.kepalaBagianInline}>
                <Text style={styles.judulBagianTanpaMargin}>
                  Interaction History ({riwayat.length})
                </Text>

                {riwayat.length > 0 ? (
                  <Pressable
                    onPress={() => router.push(`/kontak/${kontak.id}/riwayat`)}
                  >
                    <Text style={styles.tautanUbah}>Lihat Semua</Text>
                  </Pressable>
                ) : null}
              </View>

              <View style={styles.tombolLogWadah}>
                <CustomButton
                  judul="Log Interaction"
                  ikon="add-circle-outline"
                  varian="sekunder"
                  onPress={() => bukaTambahInteraksi('Phone Call')}
                />
              </View>

              <InteractionTimeline
                riwayat={riwayat.slice(0, 4)}
                onEdit={(item) => {
                  setInteraksiDiedit(item);
                  setTampilFormInteraksi(true);
                }}
                onHapus={(item) => setInteraksiDihapus(item)}
              />
            </View>

            <View style={styles.kartuBagian}>
              <View style={styles.kepalaBagianInline}>
                <Text style={styles.judulBagianTanpaMargin}>Catatan Pribadi</Text>
                {!sedangEditCatatan ? (
                  <Pressable onPress={() => setSedangEditCatatan(true)}>
                    <Text style={styles.tautanUbah}>
                      {kontak.notes ? 'Edit Catatan' : '+ Tambah Catatan'}
                    </Text>
                  </Pressable>
                ) : null}
              </View>

              {sedangEditCatatan ? (
                <View style={styles.wadahEditCatatan}>
                  <TextInput
                    value={catatanDraft}
                    onChangeText={setCatatanDraft}
                    placeholder="Tulis catatan mengenai kontak ini..."
                    placeholderTextColor={warna.teksRedup}
                    multiline
                    textAlignVertical="top"
                    style={styles.inputCatatan}
                  />
                  <View style={styles.barisTombolCatatan}>
                    <View style={styles.kolomTombol}>
                      <CustomButton
                        judul="Batal"
                        varian="sekunder"
                        onPress={() => {
                          setCatatanDraft(kontak.notes || '');
                          setSedangEditCatatan(false);
                        }}
                      />
                    </View>
                    <View style={styles.kolomTombol}>
                      <CustomButton
                        judul="Simpan Catatan"
                        onPress={simpanCatatan}
                      />
                    </View>
                  </View>
                </View>
              ) : (
                <Text style={styles.isiCatatan}>
                  {kontak.notes
                    ? kontak.notes
                    : 'Belum ada catatan pribadi untuk kontak ini.'}
                </Text>
              )}
            </View>

            <View style={styles.grupAksiBawah}>
              <CustomButton
                judul="Edit Kontak"
                ikon="create-outline"
                onPress={() => router.push(`/kontak/edit/${kontak.id}`)}
              />
              <CustomButton
                judul="Hapus Kontak"
                ikon="trash-outline"
                varian="bahaya"
                onPress={() => setTampilDialogHapus(true)}
              />
            </View>
          </>
        )}
      </ScrollView>

      <InteractionForm
        tampil={tampilFormInteraksi}
        dataAwal={interaksiDiedit}
        jenisDefault={jenisInteraksiDefault}
        onSimpan={simpanInteraksi}
        onBatal={() => {
          setTampilFormInteraksi(false);
          setInteraksiDiedit(null);
        }}
      />

      <ConfirmDialog
        tampil={Boolean(konfirmasiCatatAksi)}
        judul="Catat Interaksi?"
        pesan={`Apakah Anda ingin mencatat aktivitas ${konfirmasiCatatAksi || ''} bersama ${kontak?.firstName || 'kontak ini'} ke dalam Interaction History?`}
        labelKonfirmasi="Catat Sekarang"
        labelBatal="Nanti Saja"
        varian="utama"
        onKonfirmasi={() => {
          const jenis = konfirmasiCatatAksi || 'Phone Call';
          setKonfirmasiCatatAksi(null);
          bukaTambahInteraksi(jenis);
        }}
        onBatal={() => setKonfirmasiCatatAksi(null)}
      />

      <ConfirmDialog
        tampil={Boolean(interaksiDihapus)}
        judul="Hapus Riwayat Interaksi?"
        pesan={`Riwayat "${interaksiDihapus?.title || ''}" akan dihapus secara permanen.`}
        labelKonfirmasi="Hapus"
        labelBatal="Batal"
        varian="bahaya"
        onKonfirmasi={konfirmasiHapusInteraksi}
        onBatal={() => setInteraksiDihapus(null)}
      />

      <ConfirmDialog
        tampil={tampilDialogHapus}
        judul="Hapus Kontak?"
        pesan={
          kontak
            ? `Apakah Anda yakin ingin menghapus ${kontak.firstName} ${kontak.lastName} dari daftar kontak?`
            : 'Hapus kontak ini?'
        }
        labelKonfirmasi="Hapus"
        labelBatal="Batal"
        varian="bahaya"
        onKonfirmasi={konfirmasiHapus}
        onBatal={() => setTampilDialogHapus(false)}
      />
    </SafeAreaView>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    layar: {
      flex: 1,
      backgroundColor: warna.latar,
    },
    bilahAtas: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: JARAK.lg,
      paddingVertical: JARAK.md,
      borderBottomWidth: 1,
      borderBottomColor: warna.garis,
      backgroundColor: warna.kartu,
    },
    tombolBilah: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingVertical: JARAK.xs,
      paddingHorizontal: JARAK.xs,
    },
    tombolTekan: {
      opacity: 0.72,
    },
    teksKembali: {
      fontSize: 14,
      fontWeight: '600',
      color: warna.teks,
    },
    judulBilah: {
      fontSize: 16,
      fontWeight: '700',
      color: warna.teks,
    },
    aksiAtasKanan: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: JARAK.sm,
    },
    ikonAksiAtas: {
      width: 34,
      height: 34,
      borderRadius: RADIUS.penuh,
      backgroundColor: warna.permukaanLembut,
      alignItems: 'center',
      justifyContent: 'center',
    },
    ikonFavoritAktif: {
      backgroundColor: warna.favoritMuda,
    },
    penyeimbang: {
      width: 74,
    },
    gulir: {
      flex: 1,
    },
    kontenGulir: {
      padding: JARAK.lg,
      paddingBottom: JARAK.xxl,
    },
    kartuProfil: {
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.xl,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.xl,
      alignItems: 'center',
      marginBottom: JARAK.lg,
      ...BAYANGAN.kartu,
    },
    namaLengkap: {
      fontSize: 22,
      fontWeight: '800',
      color: warna.teks,
      textAlign: 'center',
      marginTop: JARAK.md,
      marginBottom: JARAK.sm,
      letterSpacing: -0.4,
    },
    barisLencana: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: JARAK.sm,
      marginBottom: JARAK.sm,
    },
    lencanaJabatan: {
      backgroundColor: warna.utamaMuda,
      borderRadius: RADIUS.penuh,
      paddingHorizontal: JARAK.md,
      paddingVertical: 4,
    },
    teksJabatan: {
      fontSize: 12,
      fontWeight: '600',
      color: warna.utama,
    },
    lencanaKategori: {
      backgroundColor: warna.permukaanLembut,
      borderRadius: RADIUS.penuh,
      paddingHorizontal: JARAK.md,
      paddingVertical: 4,
    },
    teksKategori: {
      fontSize: 12,
      fontWeight: '600',
      color: warna.teksSekunder,
    },
    namaPerusahaan: {
      fontSize: 14,
      fontWeight: '500',
      color: warna.teksSekunder,
      textAlign: 'center',
      marginBottom: JARAK.lg,
    },
    barisAksiCepat: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: JARAK.xl,
      width: '100%',
      paddingTop: JARAK.md,
      borderTopWidth: 1,
      borderTopColor: warna.permukaanLembut,
    },
    tombolAksiCepat: {
      alignItems: 'center',
      minWidth: 64,
    },
    lingkaranAksiCepat: {
      width: 44,
      height: 44,
      borderRadius: RADIUS.penuh,
      backgroundColor: warna.utamaMuda,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 6,
    },
    lingkaranWA: {
      backgroundColor: warna.suksesMuda,
    },
    labelAksiCepat: {
      fontSize: 12,
      fontWeight: '600',
      color: warna.teks,
    },
    kartuBagian: {
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.xl,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.lg,
      marginBottom: JARAK.lg,
      ...BAYANGAN.kartu,
    },
    judulBagian: {
      fontSize: 12,
      fontWeight: '700',
      color: warna.teksRedup,
      textTransform: 'uppercase',
      letterSpacing: 0.8,
      marginBottom: JARAK.sm,
    },
    judulBagianTanpaMargin: {
      fontSize: 12,
      fontWeight: '700',
      color: warna.teksRedup,
      textTransform: 'uppercase',
      letterSpacing: 0.8,
    },
    kepalaBagianInline: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: JARAK.md,
    },
    tombolLogWadah: {
      marginBottom: JARAK.md,
    },
    barisDetail: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: JARAK.md,
      gap: JARAK.md,
    },
    barisBergaris: {
      borderBottomWidth: 1,
      borderBottomColor: warna.permukaanLembut,
    },
    lingkaranIkon: {
      width: 40,
      height: 40,
      borderRadius: RADIUS.md,
      backgroundColor: warna.utamaMuda,
      alignItems: 'center',
      justifyContent: 'center',
    },
    wadahNilai: {
      flex: 1,
      minWidth: 0,
    },
    labelDetail: {
      fontSize: 12,
      fontWeight: '500',
      color: warna.teksRedup,
      marginBottom: 2,
    },
    nilaiDetail: {
      fontSize: 14,
      fontWeight: '600',
      color: warna.teks,
    },
    tautanUbah: {
      fontSize: 12,
      fontWeight: '700',
      color: warna.utama,
    },
    wadahEditCatatan: {
      marginTop: JARAK.xs,
    },
    isiCatatan: {
      fontSize: 14,
      lineHeight: 21,
      color: warna.teksSekunder,
    },
    inputCatatan: {
      backgroundColor: warna.permukaanLembut,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.md,
      minHeight: 92,
      fontSize: 14,
      color: warna.teks,
      marginBottom: JARAK.md,
    },
    barisTombolCatatan: {
      flexDirection: 'row',
      gap: JARAK.sm,
    },
    kolomTombol: {
      flex: 1,
    },
    grupAksiBawah: {
      gap: JARAK.sm,
    },
  });
}

