import * as Device from 'expo-device';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { createContext, useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { Icon } from 'react-native-elements';
import { styles } from '../../constants/styles';
import { useAuth } from '../../context/AuthContext';
const AuthContext = createContext<any>(null);

export default function HomeScreen() {
  const { logout } = useAuth();
  const router = useRouter();
  const { user } = useAuth();
  const [dbStatus, setDbStatus] = useState<'checking' | 'connected' | 'failed'>('checking');
  const [items, setItems] = useState([]);
  const [pallets, setPallets] = useState([]);
  const [logis, setLogis] = useState('');
  const isRealDevice = Device.isDevice;
  const [isModalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const [popupVisible, setPopupVisible] = useState(false);
  const [popupConfig, setPopupConfig] = useState({ title: '', msg: '', type: 'success' });

  const link = 'http://172.28.1.200:80/app/pc/boi/mobile_data.php';


  useEffect(() => {

  }, [pallets]);

  useFocusEffect(
    useCallback(() => {
      checkConnection()
      setPallets([])
      getInvoice('')
      return () => {
        setPallets([])
        setModalVisible(false);
      };
    }, [])
  );

  const toggleModal = async (invoice) => {
    // setLoading(true);
    // setModalVisible(true);
    try {
      const response = await fetch(`${link}?req=base_pallet&invoice=${invoice}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });
      if (!response.ok) {
        throw new Error(`Server ตอบกลับด้วย Status: ${response.status}`);
      }
      const data = await response.json();
      setPallets(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false); // 4. เลิกหมุน
    }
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
  const getInvoice = async (x) => {
    setLogis(x)
    try {
      const response = await fetch(`${link}?req=invoice&logis=${x}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });
      if (!response.ok) {
        throw new Error(`Server ตอบกลับด้วย Status: ${response.status}`);
      }
      const data = await response.json();
      if (data.status === 'success') {
        setItems(data.data);
      } else {
      }
    }
    catch (error) {
      console.error(error);
    }
  };
  const scanner = (x: any) => {
    // console.log(x)
    router.push({
      pathname: '/scan',
      params: {
        id: x,
      }
    });
  }
  const handleLogout = async () => {
    await logout();
    router.push({
      pathname: '/',
      params: {
        id: '',
      }
    });
  }

  return (
    <View style={styles.mainContainer}>
      <View style={styles.row}>
        <View style={[
          dbStatus === 'connected' ? styles.bgSuccess :
            dbStatus === 'failed' ? styles.bgDanger : styles.bgWarning,
          {
            flex: 7,
            alignItems: 'center',
            justifyContent: 'center',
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
            {dbStatus === 'connected' && " Connected to Server OK"}
            {dbStatus === 'failed' && " Server Connection Failed"}
          </Text>
        </View>
        <View style={[{
          flex: 3,
          justifyContent: 'center',
          alignItems: 'center',
        }]}>
          <TouchableOpacity
            onPress={handleLogout}
            style={[{
              backgroundColor: '#e74c3c',
              padding: 10,
              width: '100%',
              borderRadius: 2,
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
            }]}>
            <Icon
              color={'#FFF'}
              name='power'
              type='material-community'
            />
            <Text style={[{
              alignItems: 'center',
              fontWeight: 'bold',
              color: '#ffffff',
            }]}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={[styles.row, styles.statusBanner2]}>
        <TouchableOpacity style={[
          styles.col,
          logis === 'Export' ? { backgroundColor: '#ffffff' } :
            logis === 'Import' ? { backgroundColor: '#00aeff' } : { backgroundColor: '#ffffff' }]}
          onPress={() => {
            getInvoice('Import');
          }}>
          <Text style={[
            styles.invoiceNo,
            { padding: 10, textAlign: 'center', },
            logis === 'Export' ? { color: '#9696964d' } :
              logis === 'Import' ? { color: '#ffffff' } : { color: '#9696964d' },
          ]}>Import</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[
          styles.col,
          logis === 'Export' ? { backgroundColor: '#00aeff' } :
            logis === 'Import' ? { backgroundColor: '#ffffff' } : { backgroundColor: '#ffffff' }]}
          onPress={() => {
            getInvoice('Export');
          }}>
          <Text style={[styles.invoiceNo,
          { padding: 10, textAlign: 'center', },
          logis === 'Import' ? { color: '#9696964d' } :
            logis === 'Export' ? { color: '#ffffff' } : { color: '#9696964d' },]}>Export</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={items} // ข้อมูล Array
        keyExtractor={(item) => item.id.toString()} // กำหนด ID ให้แต่ละแถว
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.infoSection}>
              <Text style={styles.invoiceNo}>{item.no}</Text>
              <Text style={styles.dateText}>{item.logis} {item.date}</Text>
            </View>
            <View style={styles.actionSection}>
              {item.check_list > 0 && (
                // <TouchableOpacity style={[styles.iconBox,]}>
                <Icon
                  raised
                  name='playlist-check'
                  type='material-community' />
                // </TouchableOpacity>
              )}
              {item.status == 1 && (
                <TouchableOpacity style={[styles.iconBox,]}>
                  <Icon
                    raised
                    name='check-outline'
                    type='material-community'
                    color='#00b342' />
                </TouchableOpacity>
              )}
              {item.check_list > 0 && (
                <TouchableOpacity style={[styles.iconBox,]} onPress={() => { scanner(item.id); }}>
                  <Icon
                    raised
                    name='barcode-scan'
                    type='material-community'
                  />
                </TouchableOpacity>
              )}
            </View>

          </View>
        )}
        contentContainerStyle={
          styles.cardContainer
        }
      />
    </View >
  );
}