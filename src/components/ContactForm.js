import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import CategoryChip from '@/components/CategoryChip';
import CustomButton from '@/components/CustomButton';
import ProfileImage from '@/components/ProfileImage';
import {
  BAYANGAN,
  JARAK,
  KATEGORI_KONTAK,
  RADIUS,
  UKURAN_IKON,
} from '@/constants/warna';
import {
  formatTanggalLahir,
  parseTanggalLahirIso,
  PRESET_FOTO,
  validasiInputKontak,
} from '@/data/kontak';
import { useTema } from '@/hooks/useRelasi';

/**
 * Komponen input teks berlabel dengan pesan validasi yang konsisten.
 */
function InputKolom({
  label,
  wajib = false,
  nilai,
  onChangeText,
  placeholder,
  galat,
  keyboardType = 'default',
  autoCapitalize = 'words',
  multiline = false,
  styles,
  warna,
}) {
  return (
    <View style={styles.grupInput}>
      <Text style={styles.label}>
        {label}
        {wajib ? <Text style={styles.bintangWajib}> *</Text> : null}
      </Text>
      <TextInput
        value={nilai}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={warna.teksRedup}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[
          styles.input,
          multiline && styles.inputMultiline,
          galat && styles.inputGalat,
        ]}
      />
      {galat ? <Text style={styles.teksGalat}>{galat}</Text> : null}
    </View>
  );
}

/**
 * Formulir reusable untuk menambah atau mengedit data kontak secara menyeluruh.
 */
export default function ContactForm({
  dataAwal = null,
  labelSimpan = 'Simpan Kontak',
  onSimpan,
  onBatal,
}) {
  const { warna } = useTema();
  const styles = useMemo(() => buatGaya(warna), [warna]);

  const [firstName, setFirstName] = useState(dataAwal?.firstName || '');
  const [lastName, setLastName] = useState(dataAwal?.lastName || '');
  const [age, setAge] = useState(
    dataAwal?.age ? String(dataAwal.age) : ''
  );
  const [email, setEmail] = useState(dataAwal?.email || '');
  const [phone, setPhone] = useState(dataAwal?.phone || '');
  const [companyName, setCompanyName] = useState(dataAwal?.company?.name || '');
  const [companyTitle, setCompanyTitle] = useState(
    dataAwal?.company?.title || ''
  );
  const [companyDepartment, setCompanyDepartment] = useState(
    dataAwal?.company?.department || ''
  );
  const [university, setUniversity] = useState(dataAwal?.university || '');
  const [city, setCity] = useState(dataAwal?.address?.city || '');
  const [country, setCountry] = useState(dataAwal?.address?.country || '');
  const [image, setImage] = useState(dataAwal?.image ?? PRESET_FOTO[0]);
  const [category, setCategory] = useState(dataAwal?.category || 'Personal');
  const [isFavorite, setIsFavorite] = useState(Boolean(dataAwal?.isFavorite));
  const [birthday, setBirthday] = useState(dataAwal?.birthday || '');
  const [birthdayReminderEnabled, setBirthdayReminderEnabled] = useState(
    Boolean(dataAwal?.birthdayReminderEnabled)
  );
  const [tampilDatePicker, setTampilDatePicker] = useState(false);
  const [notes, setNotes] = useState(dataAwal?.notes || '');

  const [galat, setGalat] = useState({});
  const [sedangMenyimpan, setSedangMenyimpan] = useState(false);

  const hapusGalatKolom = (kunci) => {
    if (galat[kunci]) {
      setGalat((sebelumnya) => ({ ...sebelumnya, [kunci]: undefined }));
    }
  };

  const tanggalPickerValue = useMemo(() => {
    const iso = parseTanggalLahirIso(birthday);
    if (iso) {
      const [t, b, h] = iso.split('-').map(Number);
      return new Date(t, b - 1, h);
    }
    return new Date(1995, 0, 1);
  }, [birthday]);

  const tanganiPilihTanggal = (event, tanggalDipilih) => {
    if (Platform.OS === 'android') {
      setTampilDatePicker(false);
    }
    if (event?.type === 'dismissed' || !tanggalDipilih) {
      return;
    }
    const iso = parseTanggalLahirIso(tanggalDipilih);
    setBirthday(iso);
    hapusGalatKolom('birthday');
  };

  const tanganiSimpan = async () => {
    const hasilValidasi = validasiInputKontak({
      firstName,
      lastName,
      email,
      phone,
      birthday,
    });

    if (Object.keys(hasilValidasi).length > 0) {
      setGalat(hasilValidasi);
      return;
    }

    const birthdayIso = parseTanggalLahirIso(birthday);

    setSedangMenyimpan(true);
    try {
      await onSimpan({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        age: age.trim() ? Number(age.trim()) : null,
        email: email.trim(),
        phone: phone.trim(),
        image: image.trim(),
        university: university.trim(),
        company: {
          name: companyName.trim(),
          title: companyTitle.trim(),
          department: companyDepartment.trim(),
        },
        address: {
          city: city.trim(),
          country: country.trim(),
        },
        category,
        isFavorite,
        birthday: birthdayIso,
        birthdayReminderEnabled: Boolean(birthdayIso && birthdayReminderEnabled),
        notes: notes.trim(),
      });
    } finally {
      setSedangMenyimpan(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.wadah}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.gulir}
        contentContainerStyle={styles.konten}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.kartuPratinjau}>
          <ProfileImage
            uri={image}
            firstName={firstName || 'R'}
            lastName={lastName || 'K'}
            ukuran="besar"
          />
          <Text style={styles.judulPratinjau}>Pilih Foto Portrait</Text>
          <Text style={styles.subjudulPratinjau}>
            Pilih foto manusia sungguhan atau isi URL gambar sendiri
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.daftarPreset}
          >
            {PRESET_FOTO.map((url) => {
              const terpilih = image === url;
              return (
                <Pressable
                  key={url}
                  onPress={() => setImage(url)}
                  style={[
                    styles.itemPreset,
                    terpilih && styles.itemPresetTerpilih,
                  ]}
                >
                  <ProfileImage
                    uri={url}
                    firstName={firstName}
                    lastName={lastName}
                    ukuran="kecil"
                  />
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.kartuForm}>
          <InputKolom
            label="Nama Depan"
            wajib
            nilai={firstName}
            onChangeText={(v) => {
              setFirstName(v);
              hapusGalatKolom('firstName');
            }}
            placeholder="Contoh: Nadia"
            galat={galat.firstName}
            styles={styles}
            warna={warna}
          />

          <InputKolom
            label="Nama Belakang"
            wajib
            nilai={lastName}
            onChangeText={(v) => {
              setLastName(v);
              hapusGalatKolom('lastName');
            }}
            placeholder="Contoh: Pratama"
            galat={galat.lastName}
            styles={styles}
            warna={warna}
          />

          <InputKolom
            label="Umur (Opsional)"
            nilai={age}
            onChangeText={(v) => setAge(v.replace(/\D/g, ''))}
            placeholder="Contoh: 29"
            keyboardType="number-pad"
            autoCapitalize="none"
            styles={styles}
            warna={warna}
          />

          <InputKolom
            label="Alamat Email"
            wajib
            nilai={email}
            onChangeText={(v) => {
              setEmail(v);
              hapusGalatKolom('email');
            }}
            placeholder="nadia.pratama@perusahaan.com"
            keyboardType="email-address"
            autoCapitalize="none"
            galat={galat.email}
            styles={styles}
            warna={warna}
          />

          <InputKolom
            label="Nomor Telepon"
            wajib
            nilai={phone}
            onChangeText={(v) => {
              setPhone(v);
              hapusGalatKolom('phone');
            }}
            placeholder="+62 812-3456-7890"
            keyboardType="phone-pad"
            autoCapitalize="none"
            galat={galat.phone}
            styles={styles}
            warna={warna}
          />

          <InputKolom
            label="Nama Perusahaan"
            nilai={companyName}
            onChangeText={setCompanyName}
            placeholder="Contoh: Nusantara Digital"
            styles={styles}
            warna={warna}
          />

          <InputKolom
            label="Jabatan"
            nilai={companyTitle}
            onChangeText={setCompanyTitle}
            placeholder="Contoh: Product Designer"
            styles={styles}
            warna={warna}
          />

          <InputKolom
            label="Departemen"
            nilai={companyDepartment}
            onChangeText={setCompanyDepartment}
            placeholder="Contoh: Engineering"
            styles={styles}
            warna={warna}
          />

          <InputKolom
            label="Universitas"
            nilai={university}
            onChangeText={setUniversity}
            placeholder="Contoh: Universitas Lambung Mangkurat"
            styles={styles}
            warna={warna}
          />

          <InputKolom
            label="Kota"
            nilai={city}
            onChangeText={setCity}
            placeholder="Contoh: Banjarmasin"
            styles={styles}
            warna={warna}
          />

          <InputKolom
            label="Negara"
            nilai={country}
            onChangeText={setCountry}
            placeholder="Contoh: Indonesia"
            styles={styles}
            warna={warna}
          />

          <InputKolom
            label="URL Foto Profil (Opsional)"
            nilai={image}
            onChangeText={setImage}
            placeholder="https://randomuser.me/api/portraits/..."
            keyboardType="url"
            autoCapitalize="none"
            styles={styles}
            warna={warna}
          />

          <View style={styles.grupInput}>
            <Text style={styles.label}>Tanggal Lahir (YYYY-MM-DD)</Text>
            <View style={styles.barisTanggal}>
              <TextInput
                value={birthday}
                onChangeText={(v) => {
                  setBirthday(v);
                  hapusGalatKolom('birthday');
                  if (!v.trim()) {
                    setBirthdayReminderEnabled(false);
                  }
                }}
                placeholder="Contoh: 1995-12-15"
                placeholderTextColor={warna.teksRedup}
                autoCapitalize="none"
                autoCorrect={false}
                style={[
                  styles.input,
                  styles.inputTanggal,
                  galat.birthday && styles.inputGalat,
                ]}
              />
              <Pressable
                onPress={() => setTampilDatePicker((v) => !v)}
                style={styles.tombolKalender}
              >
                <Ionicons
                  name="calendar-outline"
                  size={UKURAN_IKON.md}
                  color={warna.utama}
                />
              </Pressable>
              {birthday ? (
                <Pressable
                  onPress={() => {
                    setBirthday('');
                    setBirthdayReminderEnabled(false);
                    hapusGalatKolom('birthday');
                  }}
                  style={styles.tombolHapusTanggal}
                >
                  <Ionicons
                    name="close-circle-outline"
                    size={UKURAN_IKON.md}
                    color={warna.teksRedup}
                  />
                </Pressable>
              ) : null}
            </View>
            {birthday && !galat.birthday && parseTanggalLahirIso(birthday) ? (
              <Text style={styles.pratinjauTanggal}>
                Terbaca: {formatTanggalLahir(birthday)}
              </Text>
            ) : null}
            {galat.birthday ? (
              <Text style={styles.teksGalat}>{galat.birthday}</Text>
            ) : null}

            {tampilDatePicker ? (
              <View style={styles.wadahDatePicker}>
                <DateTimePicker
                  value={tanggalPickerValue}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  maximumDate={new Date()}
                  minimumDate={new Date(1900, 0, 1)}
                  onChange={tanganiPilihTanggal}
                />
                {Platform.OS === 'ios' ? (
                  <Pressable
                    onPress={() => setTampilDatePicker(false)}
                    style={styles.tombolSelesaiTanggal}
                  >
                    <Text style={styles.teksSelesaiTanggal}>Selesai</Text>
                  </Pressable>
                ) : null}
              </View>
            ) : null}
          </View>

          <View style={styles.barisSakelar}>
            <View style={styles.teksSakelar}>
              <Text style={styles.labelSakelar}>Pengingat Ulang Tahun</Text>
              <Text style={styles.sublabelSakelar}>
                {parseTanggalLahirIso(birthday)
                  ? 'Notifikasi lokal akan dijadwalkan H-1 pukul 09:00'
                  : 'Isi tanggal lahir terlebih dahulu untuk mengaktifkan'}
              </Text>
            </View>
            <Switch
              value={birthdayReminderEnabled}
              disabled={!parseTanggalLahirIso(birthday)}
              onValueChange={setBirthdayReminderEnabled}
              trackColor={{ false: warna.garis, true: warna.utama }}
              thumbColor={warna.putih}
            />
          </View>

          <View style={styles.grupInput}>
            <Text style={styles.label}>Kategori</Text>
            <View style={styles.wadahKategori}>
              {KATEGORI_KONTAK.map((kat) => (
                <CategoryChip
                  key={kat}
                  label={kat}
                  aktif={category === kat}
                  varian="solid"
                  onPress={() => setCategory(kat)}
                />
              ))}
            </View>
          </View>

          <View style={styles.barisSakelar}>
            <View style={styles.teksSakelar}>
              <Text style={styles.labelSakelar}>Tandai sebagai Favorit</Text>
              <Text style={styles.sublabelSakelar}>
                Muncul cepat di beranda dan tab Favorites
              </Text>
            </View>
            <Switch
              value={isFavorite}
              onValueChange={setIsFavorite}
              trackColor={{ false: warna.garis, true: warna.utama }}
              thumbColor={warna.putih}
            />
          </View>

          <InputKolom
            label="Catatan Pribadi"
            nilai={notes}
            onChangeText={setNotes}
            placeholder="Tambahkan catatan konteks pertemuan, proyek, atau pengingat..."
            multiline
            autoCapitalize="sentences"
            styles={styles}
            warna={warna}
          />
        </View>

        <View style={styles.grupTombol}>
          <CustomButton
            judul={labelSimpan}
            ikon="checkmark-circle-outline"
            onPress={tanganiSimpan}
            sedangMemuat={sedangMenyimpan}
          />
          {onBatal ? (
            <CustomButton
              judul="Batal"
              varian="sekunder"
              onPress={onBatal}
              nonaktif={sedangMenyimpan}
            />
          ) : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    wadah: {
      flex: 1,
    },
    gulir: {
      flex: 1,
    },
    konten: {
      padding: JARAK.lg,
      paddingBottom: JARAK.xxl,
    },
    kartuPratinjau: {
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.xl,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.lg,
      alignItems: 'center',
      marginBottom: JARAK.lg,
      ...BAYANGAN.kartu,
    },
    judulPratinjau: {
      fontSize: 15,
      fontWeight: '700',
      color: warna.teks,
      marginTop: JARAK.md,
      marginBottom: 2,
    },
    subjudulPratinjau: {
      fontSize: 12,
      color: warna.teksRedup,
      textAlign: 'center',
      marginBottom: JARAK.md,
    },
    daftarPreset: {
      gap: JARAK.sm,
      paddingHorizontal: JARAK.xs,
    },
    itemPreset: {
      padding: 3,
      borderRadius: RADIUS.penuh,
      borderWidth: 2,
      borderColor: 'transparent',
    },
    itemPresetTerpilih: {
      borderColor: warna.utama,
    },
    kartuForm: {
      backgroundColor: warna.kartu,
      borderRadius: RADIUS.xl,
      borderWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.lg,
      marginBottom: JARAK.lg,
      ...BAYANGAN.kartu,
    },
    grupInput: {
      marginBottom: JARAK.md,
    },
    label: {
      fontSize: 13,
      fontWeight: '600',
      color: warna.teks,
      marginBottom: 6,
    },
    bintangWajib: {
      color: warna.bahaya,
    },
    input: {
      backgroundColor: warna.permukaanLembut,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: warna.garis,
      paddingHorizontal: JARAK.md,
      paddingVertical: 11,
      fontSize: 14,
      color: warna.teks,
    },
    inputMultiline: {
      minHeight: 88,
      paddingTop: 12,
    },
    inputGalat: {
      borderColor: warna.bahaya,
      backgroundColor: warna.bahayaMuda,
    },
    teksGalat: {
      fontSize: 12,
      color: warna.bahaya,
      marginTop: 4,
    },
    barisTanggal: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: JARAK.sm,
    },
    inputTanggal: {
      flex: 1,
    },
    tombolKalender: {
      width: 44,
      height: 44,
      borderRadius: RADIUS.md,
      backgroundColor: warna.utamaMuda,
      borderWidth: 1,
      borderColor: warna.utamaGaris,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tombolHapusTanggal: {
      width: 40,
      height: 44,
      borderRadius: RADIUS.md,
      backgroundColor: warna.permukaanLembut,
      borderWidth: 1,
      borderColor: warna.garis,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pratinjauTanggal: {
      fontSize: 12,
      color: warna.utama,
      fontWeight: '600',
      marginTop: 4,
    },
    wadahDatePicker: {
      marginTop: JARAK.sm,
      backgroundColor: warna.permukaanLembut,
      borderRadius: RADIUS.md,
      padding: JARAK.sm,
    },
    tombolSelesaiTanggal: {
      alignSelf: 'flex-end',
      paddingHorizontal: JARAK.md,
      paddingVertical: 6,
    },
    teksSelesaiTanggal: {
      fontSize: 13,
      fontWeight: '700',
      color: warna.utama,
    },
    wadahKategori: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: JARAK.sm,
    },
    barisSakelar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: JARAK.sm,
      marginBottom: JARAK.md,
      gap: JARAK.md,
    },
    teksSakelar: {
      flex: 1,
    },
    labelSakelar: {
      fontSize: 14,
      fontWeight: '600',
      color: warna.teks,
    },
    sublabelSakelar: {
      fontSize: 12,
      color: warna.teksRedup,
      marginTop: 2,
    },
    grupTombol: {
      gap: JARAK.sm,
    },
  });
}

