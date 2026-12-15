import { useEffect, useMemo, useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import CategoryChip from '@/components/CategoryChip';
import CustomButton from '@/components/CustomButton';
import {
  BAYANGAN,
  JARAK,
  JENIS_INTERAKSI,
  RADIUS,
  UKURAN_IKON,
} from '@/constants/warna';
import { formatWaktuInteraksi } from '@/data/kontak';
import { useTema } from '@/hooks/useRelasi';

/**
 * Modal formulir untuk mencatat atau mengedit riwayat interaksi kontak.
 */
export default function InteractionForm({
  tampil,
  dataAwal = null,
  jenisDefault = 'Phone Call',
  onSimpan,
  onBatal,
}) {
  const { warna } = useTema();
  const styles = useMemo(() => buatGaya(warna), [warna]);

  const [type, setType] = useState(dataAwal?.type || jenisDefault);
  const [title, setTitle] = useState(dataAwal?.title || '');
  const [notes, setNotes] = useState(dataAwal?.notes || '');
  const [dateTime, setDateTime] = useState(
    dataAwal?.dateTime ? new Date(dataAwal.dateTime) : new Date()
  );
  const [modePicker, setModePicker] = useState(null);
  const [galatJudul, setGalatJudul] = useState('');

  useEffect(() => {
    if (tampil) {
      setType(dataAwal?.type || jenisDefault);
      setTitle(dataAwal?.title || '');
      setNotes(dataAwal?.notes || '');
      setDateTime(dataAwal?.dateTime ? new Date(dataAwal.dateTime) : new Date());
      setModePicker(null);
      setGalatJudul('');
    }
  }, [tampil, dataAwal, jenisDefault]);

  const tanganiPilihWaktu = (event, nilaiBaru) => {
    if (Platform.OS === 'android') {
      setModePicker(null);
    }
    if (event?.type === 'dismissed' || !nilaiBaru) {
      return;
    }
    const gabung = new Date(dateTime);
    if (modePicker === 'date') {
      gabung.setFullYear(
        nilaiBaru.getFullYear(),
        nilaiBaru.getMonth(),
        nilaiBaru.getDate()
      );
    } else if (modePicker === 'time') {
      gabung.setHours(nilaiBaru.getHours(), nilaiBaru.getMinutes(), 0, 0);
    }
    setDateTime(gabung);
  };

  const tanganiSimpan = () => {
    const judulBersih = title.trim();
    if (!judulBersih) {
      setGalatJudul('Judul interaksi wajib diisi.');
      return;
    }

    onSimpan({
      type,
      title: judulBersih,
      notes: notes.trim(),
      dateTime: dateTime.toISOString(),
    });
  };

  return (
    <Modal
      visible={tampil}
      transparent
      animationType="slide"
      onRequestClose={onBatal}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.kepala}>
            <Text style={styles.judul}>
              {dataAwal?.id ? 'Edit Interaction' : 'Log Interaction'}
            </Text>
            <Pressable onPress={onBatal} hitSlop={8}>
              <Ionicons
                name="close"
                size={UKURAN_IKON.lg}
                color={warna.teksRedup}
              />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.label}>Jenis Interaksi</Text>
            <View style={styles.daftarJenis}>
              {JENIS_INTERAKSI.map((jenis) => (
                <CategoryChip
                  key={jenis.nilai}
                  label={jenis.nilai}
                  aktif={type === jenis.nilai}
                  varian="solid"
                  onPress={() => setType(jenis.nilai)}
                />
              ))}
            </View>

            <Text style={styles.label}>Judul Aktivitas *</Text>
            <TextInput
              value={title}
              onChangeText={(v) => {
                setTitle(v);
                if (galatJudul) {
                  setGalatJudul('');
                }
              }}
              placeholder="Contoh: Follow up proposal proyek"
              placeholderTextColor={warna.teksRedup}
              style={[styles.input, galatJudul && styles.inputGalat]}
            />
            {galatJudul ? (
              <Text style={styles.teksGalat}>{galatJudul}</Text>
            ) : null}

            <Text style={styles.label}>Tanggal & Waktu</Text>
            <View style={styles.barisWaktu}>
              <Pressable
                onPress={() => setModePicker('date')}
                style={styles.tombolWaktu}
              >
                <Ionicons
                  name="calendar-outline"
                  size={UKURAN_IKON.sm}
                  color={warna.utama}
                />
                <Text style={styles.teksWaktu}>Ubah Tanggal</Text>
              </Pressable>

              <Pressable
                onPress={() => setModePicker('time')}
                style={styles.tombolWaktu}
              >
                <Ionicons
                  name="time-outline"
                  size={UKURAN_IKON.sm}
                  color={warna.utama}
                />
                <Text style={styles.teksWaktu}>Ubah Jam</Text>
              </Pressable>
            </View>
            <Text style={styles.pratinjauWaktu}>
              {formatWaktuInteraksi(dateTime.toISOString())}
            </Text>

            {modePicker ? (
              <View style={styles.wadahPicker}>
                <DateTimePicker
                  value={dateTime}
                  mode={modePicker}
                  is24Hour
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={tanganiPilihWaktu}
                />
                {Platform.OS === 'ios' ? (
                  <Pressable
                    onPress={() => setModePicker(null)}
                    style={styles.tombolTutupPicker}
                  >
                    <Text style={styles.teksTutupPicker}>Selesai</Text>
                  </Pressable>
                ) : null}
              </View>
            ) : null}

            <Text style={styles.label}>Catatan / Deskripsi</Text>
            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder="Ringkasan hasil percakapan atau tindak lanjut..."
              placeholderTextColor={warna.teksRedup}
              multiline
              textAlignVertical="top"
              style={[styles.input, styles.inputCatatan]}
            />

            <View style={styles.grupTombol}>
              <CustomButton
                judul={dataAwal?.id ? 'Simpan Perubahan' : 'Simpan Interaksi'}
                ikon="checkmark-circle-outline"
                onPress={tanganiSimpan}
              />
              <CustomButton
                judul="Batal"
                varian="sekunder"
                onPress={onBatal}
              />
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function buatGaya(warna) {
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: warna.overlay,
      justifyContent: 'flex-end',
    },
    sheet: {
      maxHeight: '88%',
      backgroundColor: warna.kartu,
      borderTopLeftRadius: RADIUS.xl,
      borderTopRightRadius: RADIUS.xl,
      borderTopWidth: 1,
      borderColor: warna.garis,
      padding: JARAK.xl,
      ...BAYANGAN.kartu,
    },
    kepala: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: JARAK.lg,
    },
    judul: {
      fontSize: 18,
      fontWeight: '800',
      color: warna.teks,
    },
    label: {
      fontSize: 13,
      fontWeight: '600',
      color: warna.teks,
      marginBottom: 6,
      marginTop: JARAK.sm,
    },
    daftarJenis: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: JARAK.sm,
      marginBottom: JARAK.sm,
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
    inputGalat: {
      borderColor: warna.bahaya,
      backgroundColor: warna.bahayaMuda,
    },
    teksGalat: {
      fontSize: 12,
      color: warna.bahaya,
      marginTop: 4,
    },
    inputCatatan: {
      minHeight: 84,
      marginBottom: JARAK.lg,
    },
    barisWaktu: {
      flexDirection: 'row',
      gap: JARAK.sm,
      marginBottom: 6,
    },
    tombolWaktu: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      backgroundColor: warna.utamaMuda,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: warna.utamaGaris,
      paddingVertical: 10,
    },
    teksWaktu: {
      fontSize: 13,
      fontWeight: '600',
      color: warna.utama,
    },
    pratinjauWaktu: {
      fontSize: 12,
      fontWeight: '600',
      color: warna.teksRedup,
      marginBottom: JARAK.sm,
    },
    wadahPicker: {
      backgroundColor: warna.permukaanLembut,
      borderRadius: RADIUS.md,
      padding: JARAK.sm,
      marginBottom: JARAK.sm,
    },
    tombolTutupPicker: {
      alignSelf: 'flex-end',
      paddingHorizontal: JARAK.md,
      paddingVertical: 6,
    },
    teksTutupPicker: {
      fontSize: 13,
      fontWeight: '700',
      color: warna.utama,
    },
    grupTombol: {
      gap: JARAK.sm,
      paddingBottom: JARAK.sm,
    },
  });
}

