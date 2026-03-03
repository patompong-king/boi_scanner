import * as Device from 'expo-device';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { createContext, useCallback, useState } from 'react';
import {
    Alert,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import Modal from 'react-native-modal';
import { styles } from '../../constants/styles';
import { useAuth } from '../../context/AuthContext';
const AuthContext = createContext<any>(null);
export default function LoginScreen() {
    const { login } = useAuth();
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [dbStatus, setDbStatus] = useState<'checking' | 'connected' | 'failed'>('checking');
    const isRealDevice = Device.isDevice;
    // const [modalVisible, setModalVisible] = useState(false);
    const [modalText, setModalText] = useState('');
    const [isModalVisible, setModalVisible] = useState(false);

    // const link = 'http://127.0.0.1/king/test/data.php';
    // // const link = 'http://10.0.2.2/king/test/data.php';
    const link = 'http://172.28.1.200:80/app/pc/boi/mobile_data.php';

    useFocusEffect(
        useCallback(() => {
            checkConnection();
            return () => {
            };
        }, [])
    );

    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };

    const checkConnection = async () => {

        // toggleModal()
        // setModalVisible(true)
        setDbStatus('checking'); // เซ็ตให้หมุนใหม่เวลาทีกดปุ่ม Test
        try {
            const response = await fetch(`${link}?req=test_conn`);
            if (!response.ok) {
                throw new Error(`Server ตอบกลับด้วย Status: ${response.status}`);
            }
            const data = await response.json();
            if (data.status === 'connected') {
                setDbStatus('connected');
                setModalText('Server connected OK')
            } else {
                setDbStatus('failed');
                setModalText('Server connected failed')
            }
        }
        catch (error) {
            console.error(error);
            setDbStatus('failed');
            alert("ERROR: " + error.message);
        }
    };

    const handleLogin = async () => {
        try {
            const response = await fetch(`${link}?req=login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: `username=${username}&password=${password}`,
            });

            const result = await response.json();

            if (result.status === 'success') {
                await login(result.user);
                router.replace('/home');
            } else {
                Alert.alert('ผิดพลาด', result.message || 'Username หรือ Password ไม่ถูกต้อง');
            }
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'ไม่สามารถเชื่อมต่อกับ Server ได้');
        }
    };

    return (
        <View style={styles.mainContainer}>
            <Modal isVisible={isModalVisible}>
                <View style={styles.modalView}>
                    <Text style={[styles.modalText, {
                        fontSize: 20,
                        paddingVertical: 30,
                        fontWeight: '600',
                    }]}>{modalText}</Text>
                    <TouchableOpacity style={[{
                        backgroundColor: '#6c757d',
                        padding: 10,
                        borderRadius: 3,
                        alignItems: 'center',
                        marginTop: 5,
                    }]} onPress={toggleModal}>
                        <Text style={[styles.textStyle, {
                            fontSize: 20,
                            paddingHorizontal: 30,
                            fontWeight: '600',
                        }]}>OK</Text>
                    </TouchableOpacity>
                </View>
            </Modal>
            <LinearGradient
                // 🎨 กำหนดสีที่ต้องการ (ไล่จากบนลงล่างเป็นค่าเริ่มต้น)
                colors={['#4c829f', '#3b5998', '#192f6a']}
                style={styles.background}>

                <View style={styles.loginBox}>
                    <Text style={styles.header}>Welcome</Text>
                    {dbStatus === 'connected' && (
                        <TextInput
                            style={[styles.input, { marginBottom: 15, }]}
                            placeholder="Username"
                            value={username}
                            onChangeText={setUsername}
                            autoCapitalize="none"
                        />
                    )}
                    {dbStatus === 'connected' && (
                        <TextInput
                            style={[styles.input, { marginBottom: 15, }]}
                            placeholder="Password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />
                    )}

                    {dbStatus === 'connected' && (
                        <TouchableOpacity style={styles.button} onPress={handleLogin}>
                            <Text style={styles.buttonText}>Login</Text>
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: '#6c757d', marginTop: 10 }]}
                        onPress={checkConnection}
                    >
                        <Text style={styles.buttonText}>Re-test Connection</Text>
                    </TouchableOpacity>
                </View>
                <View style={[dbStatus === 'connected' ? styles.bgSuccess :
                    dbStatus === 'failed' ? styles.bgDanger : styles.bgWarning, {
                    alignItems: 'center',
                    justifyContent: 'center',
                }]}>
                    <Text>Server {dbStatus}</Text>
                </View>
            </LinearGradient>
        </View>
    );
}
