import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Icon } from 'react-native-elements';
import Modal from 'react-native-modal'; // ใช้ตัวที่คุณมี Source Code อยู่

// กำหนดว่า Popup นี้จะรับค่าอะไรได้บ้าง
interface MyPopupProps {
  isVisible: boolean;
  title: string;
  message: string;
  type: 'success' | 'error' | 'warning';
  onClose: () => void;
  onConfirm?: () => void; // (Optional) สำหรับปุ่มยืนยัน
}

const MyPopup = ({ isVisible, title, message, type, onClose, onConfirm }: MyPopupProps) => {
  // เลือกสีตามประเภท
  const themeColor = type === 'success' ? '#4CD964' : type === 'error' ? '#FF3B30' : '#FFCC00';
  const iconName = type === 'success' ? 'check-circle-outline' : type === 'error' ? 'alert-circle-outline' : 'alert';

  return (
    <Modal isVisible={isVisible} onBackdropPress={onClose} animationIn="zoomIn" animationOut="zoomOut">
      <View style={styles.container}>
        {/* <Icon name={iconName} type="material-community" color={themeColor} size={60} /> */}
        <Icon
          raised
          size={60}
          name={iconName}
          type='material-community'
        />

        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
        {type === 'error' && (
          <View style={styles.buttonGroup}>
            <TouchableOpacity style={[styles.button, { backgroundColor: themeColor }]} onPress={onClose}>
              <Text style={styles.buttonText}>ตกลง</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: 'white', padding: 25, borderRadius: 20, alignItems: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', marginTop: 15 },
  message: { fontSize: 16, textAlign: 'center', marginVertical: 15, color: '#666' },
  buttonGroup: { width: '100%', marginTop: 10 },
  button: { paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});

export default MyPopup;