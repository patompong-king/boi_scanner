
import * as Device from 'expo-device';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useRef, useState, useEffect } from 'react';
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Icon } from 'react-native-elements';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../context/AuthContext';
import { SelectList } from 'react-native-dropdown-select-list'
import Modal from 'react-native-modal';
import { styles } from '../../constants/styles';
import MyPopup from '../MyPopup';

export default function ScanScreen() {
    const { user } = useAuth();

    const router = useRouter();
    const [dbStatus, setDbStatus] = useState<'checking' | 'connected' | 'failed'>('checking');
    const { id } = useLocalSearchParams();
    const [barcode, setBarcode] = useState('');
    const [area, setArea] = useState('');
    const [areaList, setAreaList] = useState([]);
    const [invoice, setInvoice] = useState([]);
    const [pallets, setPallets] = useState([]);
    const isRealDevice = Device.isDevice;
    const [resetKey, setResetKey] = useState(0);
    const [modalVisible, setModalVisible] = useState(false);
    const [modalMsg, setModalMsg] = useState('');
    const [isError, setIsError] = useState(false);
    const [modalDelete, setModalDelete] = useState(false);
    const [modalDeleteText, setModalDeleteText] = useState('');
    const [deleteItem, setDeleteItem] = useState(null);

    const [popupVisible, setPopupVisible] = useState(false);
    const [popupConfig, setPopupConfig] = useState({ title: '', msg: '', type: 'success' });


    const link = 'http://172.28.1.200:80/app/pc/boi/mobile_data.php';


    useEffect(() => {
        console.log(area);
    }, [area]);

    useFocusEffect(
        useCallback(() => {
            checkConnection();
            loadInvouice(id);
            loadPallet(id);
            loadArea();
            setResetKey(prev => prev + 1);
            return () => {
                setResetKey(prev => prev + 1);
                setBarcode('');
                setArea('');
                setInvoice([]);
                setPallets([]);
                setAreaList([]);
                console.log('ออกจากหน้าจอแล้ว');
                // setResetKey(prev => prev + 1);
            };
        }, [id]) // จะทำงานใหม่ทุกครั้งที่ ID เปลี่ยน หรือหน้าจอนี้ถูก Focus
    );
    const toggleModal = () => {
        setModalVisible(!modalVisible);
    };
    const showAlert = (msg, error = false) => {
        setModalMsg(msg);
        setIsError(error);
        setModalVisible(true);
    };

    const checkConnection = async () => {
        setDbStatus('checking'); // เซ็ตให้หมุนใหม่เวลาทีกดปุ่ม Test
        try {
            const response = await fetch(`${link}?req=test_conn`);
            if (!response.ok) {
                throw new Error(`Server ตอบกลับด้วย Status: ${response.status}`);
            }
            const data = await response.json();
            if (data.status === 'connected') {
                setDbStatus('connected');
            } else {
                setDbStatus('failed');
            }
        }
        catch (error) {
            console.error(error);
            setDbStatus('failed');
        }
    };

    const loadInvouice = async (id) => {
        const response = await fetch(`${link}?req=get_invoice&id=${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });
        const data = await response.json();
        setInvoice(data);
    }
    const loadArea = async () => {
        try {
            const response = await fetch(`${link}?req=area`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            });
            const dataArea = await response.json();
            const formattedData = dataArea.map((x) => ({
                key: `${x.name}`, // ข้อความที่จะโชว์
                value: x.name,                        // ค่าที่จะส่งไปใช้งานต่อ
            }));
            setAreaList(formattedData);
        }
        catch (error) {
            console.error(error);
        }
    }
    const loadPallet = async (x) => {
        const response2 = await fetch(`${link}?req=pallet&invoice=${x}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
        });
        if (!response2.ok) {
            throw new Error('Network response was not ok');
        }
        const dataPallet = await response2.json();
        // ตรวจสอบว่าเป็น Array จริงหรือไม่ก่อนทำการ reverse (กันแอปเด้ง)
        if (Array.isArray(dataPallet)) {
            const reversedData = [...dataPallet].reverse(); // ✅ ถูกต้องตามที่คุณเขียน
            setPallets(reversedData);
        } else {
            console.error('Data is not an array:', dataPallet);
        }
    }
    const addItem = async (code) => {
        if (!area) {
            setPopupConfig({ title: 'เกิดข้อผิดพลาด', msg: 'กรุณา เลือก Area', type: 'error' });
            setPopupVisible(true);
            setBarcode('')
            return;
        }
        if (code) {
            const isDuplicate = pallets.some(x => x.pallet === code);
            if (isDuplicate) {
                // showAlert(`⚡ ${code} สแกนไปแล้ว!`, true);
                setBarcode('')
                setPopupConfig({ title: 'เกิดข้อผิดพลาด', msg: 'บาร์โค้ดนี้ถูกสแกนไปแล้ว', type: 'error' });
                setPopupVisible(true);
            } else {
                setBarcode('')
                console.log(`invoice=${id}&user=${user.code}&pallet=${code}&area=${area}`)
                const response = await fetch(`${link}?req=check_pallet`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: `invoice=${id}&user=${user.code}&pallet=${code}&area=${area}`,
                });
                const result = await response.json();
                if (result.status === 'success') {
                    loadPallet(id);
                } else {
                    setPopupConfig({ title: 'เกิดข้อผิดพลาด', msg: 'เซิร์ฟเวอร์ขัดข้อง กรุณาลองใหม่', type: 'error' });
                    setPopupVisible(true);
                }
            }
        }
    }
    const requestDelete = (item) => {
        setDeleteItem(item); // บันทึกไว้ว่าจะลบตัวไหน
        setModalDelete(true); // เปิด Modal ยืนยัน
        setModalDeleteText(`ยืนยันการลบ ${item.pallet}`)
    };
    const deletePallet = async (x: any[]) => {
        const response = await fetch(`${link}?req=deletePallet`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `id=${x.id}`,
        });
        const result = await response.json();
        if (result.status === 'success') {
            setModalDelete(false)
            setDeleteItem([])
            loadPallet(id);
            setPopupConfig({ title: 'Success', msg: 'ลบรายการ สำเร็จ', type: 'success' });
            setPopupVisible(true);

            setTimeout(() => {
                setPopupVisible(false);
            }, 3000);
        } else {
            setPopupConfig({ title: 'เกิดข้อผิดพลาด', msg: 'ลบรายการ ไม่สำเร็จ', type: 'error' });
            setPopupVisible(true);
            // Alert.alert('Error', 'ลบรายการ ไม่สำเร็จ');
        }
    }
    const clearAll = () => {
        Alert.alert(
            "ยืนยันการลบ", // หัวข้อ
            "คุณแน่ใจใช่ไหมว่าต้องการลบรายการทั้งหมด? การกระทำนี้ย้อนกลับไม่ได้นะ", // รายละเอียด
            [
                {
                    text: "ไม่",
                    onPress: () => console.log("Cancel Pressed"),
                    style: "cancel" // สไตล์ปุ่มสำหรับ iOS จะเป็นตัวหนา/สีฟ้า
                },
                {
                    text: "ใช่",
                    onPress: async () => {
                        const response = await fetch(`${link}?req=clearAll`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: `id=${id}`,
                        });
                        const result = await response.json();
                        if (result.status === 'success') {
                            loadPallet(id);
                        } else {
                            setPopupConfig({ title: 'เกิดข้อผิดพลาด', msg: 'ลบรายการ ไม่สำเร็จ', type: 'error' });
                            setPopupVisible(true);
                        }
                    },
                    style: "destructive"
                }
            ],
            { cancelable: true }
        );
    }
    const scan_complete = async () => {
        const response = await fetch(`${link}?req=scan_complete`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `id=${id}&user=${user.code}&status=1`,
        });
        const result = await response.json();
        console.log(result.status)
        if (result.status === 'success') {
            setPopupConfig({ title: 'Success', msg: 'ลบรายการ สำเร็จ', type: 'success' });
            setPopupVisible(true);
            setTimeout(() => {
                setPopupVisible(false);
                router.replace('/home');
            }, 3000);
        } else {
            setPopupConfig({ title: 'เกิดข้อผิดพลาด', msg: 'บันทึกรายการ ไม่สำเร็จ', type: 'error' });
            setPopupVisible(true);
        }
    }
    const pageBack = () => {
        router.replace('/home');
    }
    const renderItem = ({ item }) => {
        // 🚩 ป้องกัน Error ด้วยการเช็คว่า item มีค่าหรือไม่
        if (!item) return null;

        return (
            <View style={[styles.card, styles.row]}>
                {/* ✅ ใช้ ?. (Optional Chaining) เพื่อความปลอดภัยชั้นที่สอง */}
                <View style={[styles.col]}>
                    <Text>{item?.pallet} -> {item?.area}</Text>
                    <Text>{item?.timestamp}</Text>
                </View>
                <View style={[styles.col, { justifyContent: 'center', alignItems: 'flex-end', }]}>
                    <TouchableOpacity style={[styles.iconBox, {
                        // elevation: 3,
                        // shadowColor: '#000',
                        // shadowOffset: { width: 0, height: 2 },
                        // shadowOpacity: 0.2,
                    }]}>
                        <Icon
                            // raised
                            // reverse
                            name='delete-sweep-outline'
                            type='material-community'
                            color='#FF0000'
                            containerStyle={{
                                backgroundColor: '#ffffff',
                                padding: 10,
                                borderRadius: 100,
                                elevation: 3,
                                shadowColor: '#FF0000',
                                shadowOffset: { width: 0, height: 2 },
                                shadowOpacity: 0.2,
                            }}
                            onPress={() => { requestDelete(item) }} />
                    </TouchableOpacity>
                </View>
            </View>
        );
    };
    return (
        <View style={styles.mainContainer}>
            <Modal isVisible={modalDelete}>
                <View style={styles.modalView}>
                    <Text style={[styles.modalText, {
                        fontSize: 20,
                        paddingVertical: 30,
                        fontWeight: '600',
                    }]}>{modalDeleteText}</Text>
                    <View style={styles.row}>
                        <View style={[{
                            flex: 3,
                            justifyContent: 'center',
                            alignItems: 'center',
                        }]}>
                            <TouchableOpacity style={[{
                                paddingVertical: 5,
                                borderRadius: 3,
                                alignItems: 'center',
                                backgroundColor: '#0088ff',
                                paddingVertical: 5,
                                paddingHorizontal: 30,
                            }]}
                                onPress={() => {
                                    setModalDelete(false)
                                    setDeleteItem([])
                                }}>
                                <Text style={[styles.buttonText]}>No</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={[{
                            flex: 3,
                            justifyContent: 'center',
                            alignItems: 'center',
                        }]}>
                            <TouchableOpacity style={[{
                                paddingVertical: 5,
                                borderRadius: 3,
                                alignItems: 'center',
                                backgroundColor: '#ff0000',
                                paddingVertical: 5,
                                paddingHorizontal: 30,
                            }]}
                                onPress={() => deletePallet(deleteItem)}>
                                <Text style={[styles.buttonText]}>Yes</Text>
                            </TouchableOpacity>
                        </View>
                        {/* <View style={[{
                            flex: 3,
                            justifyContent: 'center',
                            alignItems: 'center',
                        }]}>
                            <TouchableOpacity style={[{
                                backgroundColor: '#d40000',
                                flex: 5,
                                borderRadius: 3,
                                alignItems: 'center',
                            }]} onPress={() => deletePallet(deleteItem)}>
                                <Text style={[{
                                    paddingHorizontal: 30,
                                    fontWeight: '600',
                                }]}>Yes</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={[{
                            flex: 3,
                            justifyContent: 'center',
                            alignItems: 'center',
                        }]}>
                            <TouchableOpacity style={[{
                                backgroundColor: '#0088ff',
                                flex: 5,
                                borderRadius: 3,
                                alignItems: 'center',
                            }]} onPress={() => setModalDelete(false)}>
                                <Text style={[{
                                    fontSize: 20,
                                    paddingHorizontal: 30,
                                    fontWeight: '600',
                                }]}>No</Text>
                            </TouchableOpacity>
                        </View> */}
                    </View>
                </View>
            </Modal>
            <Modal isVisible={modalVisible}>
                <View style={styles.modalView}>
                    <Text style={[styles.modalText, {
                        fontSize: 20,
                        paddingVertical: 30,
                        fontWeight: '600',
                    }]}>{modalMsg}</Text>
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
            <View style={styles.row}>
                <View style={[{
                    flex: 3,
                    justifyContent: 'center',
                    alignItems: 'center',
                }]}>
                    <TouchableOpacity
                        onPress={pageBack}
                        style={[{
                            backgroundColor: '#3f3f3f',
                            padding: 10,
                            width: '100%',
                            borderRadius: 2,
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexDirection: 'row',
                        }]}>

                        <Icon
                            color={'#FFF'}
                            name='menu-left-outline'
                            type='material-community'
                        />
                        <Text style={[{
                            alignItems: 'center',
                            fontWeight: 'bold',
                            color: '#ffffff',
                        }]}>Back</Text>
                    </TouchableOpacity>
                </View>
                <View style={[
                    dbStatus === 'connected' ? styles.bgSuccess :
                        dbStatus === 'failed' ? styles.bgDanger : styles.bgWarning,
                    {
                        flex: 7,
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexDirection: 'row',
                    }]}>
                    {dbStatus === 'connected' && (
                        <Icon
                            color={'#FFF'}
                            name='database-check-outline'
                            type='material-community'
                        />
                    )}
                    {dbStatus === 'failed' && (
                        <Icon
                            color={'#FFF'}
                            name='database-alert-outline'
                            type='material-community'
                        />
                    )}
                    <Text style={styles.statusText}>
                        {dbStatus === 'checking' && `Checking the connection...`}
                        {dbStatus === 'connected' && "Connected to Server OK"}
                        {dbStatus === 'failed' && "Server Connection Failed"}
                    </Text>
                </View>
            </View>
            <View style={[styles.tabHeader]}>
                <Text style={[{
                    fontSize: 42,
                    fontWeight: 'bold',
                    textAlign: 'center',
                    color: '#000000',
                }]}>Scanner</Text>
                <Text style={[{ textAlign: 'center', paddingTop: 1, paddingBottom: 1, }]}>{invoice.logis} : {invoice.no}</Text>
            </View>
            <View style={[styles.Box]}>
                <SelectList
                    key={resetKey}
                    boxStyles={styles.input}
                    dropdownStyles={styles.input}
                    setSelected={(val) => { setArea(val); }}
                    data={areaList}
                    placeholder="เลือกรายการ"
                />
                <TextInput
                    style={styles.input}
                    autoFocus={true}
                    showSoftInputOnFocus={false}
                    blurOnSubmit={false}
                    placeholder="Barcode"
                    value={barcode}
                    onChangeText={setBarcode}
                    onSubmitEditing={(event) => {
                        const value = event.nativeEvent.text;
                        addItem(value);
                    }}
                />
                <FlatList
                    style={[{ paddingHorizontal: 4 }]}
                    data={pallets}
                    renderItem={renderItem}
                    keyExtractor={(item, index) => index.toString()}
                    ListEmptyComponent={<Text>ไม่พบข้อมูลพาเลท</Text>}
                    contentContainerStyle={
                        styles.cardContainer
                    }
                />
                <View style={[styles.row, { backgroundColor: '#ffffff', }]}>
                    <View style={[{
                        flex: 3,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }]}>
                        <TouchableOpacity
                            onPress={() => { clearAll() }}
                            style={[{
                                backgroundColor: '#d70000',
                                padding: 10,
                                width: '100%',
                                borderRadius: 2,
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexDirection: 'row',
                            }]}>

                            <Icon
                                color={'#FFF'}
                                name='delete-forever-outline'
                                type='material-community'
                            />
                            <Text style={[{
                                alignItems: 'center',
                                fontWeight: 'bold',
                                color: '#ffffff',
                            }]}>Clear all</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={[{
                        flex: 4,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }]}>
                        <Text style={[{
                            fontSize: 20,
                            fontWeight: 'bold',
                        }]}>{pallets.length}/{invoice.check_list}</Text>
                    </View>

                    <View style={[{
                        flex: 3,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }]}>
                        <TouchableOpacity
                            onPress={() => { scan_complete() }}
                            style={[{
                                backgroundColor: '#005aa9',
                                padding: 10,
                                width: '100%',
                                borderRadius: 2,
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexDirection: 'row',
                            }]}>
                            <Text style={[{
                                alignItems: 'center',
                                fontWeight: 'bold',
                                color: '#ffffff',
                            }]}>Complete</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            <MyPopup
                isVisible={popupVisible}
                title={popupConfig.title}
                message={popupConfig.msg}
                type={popupConfig.type as any}
                onClose={() => setPopupVisible(false)}
            />
        </View>
    );
}
