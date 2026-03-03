// styles.ts
import { Dimensions, StyleSheet } from 'react-native';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({

    container: {
        flex: 1,
    },
    background: {
        flex: 1, // ให้ขยายเต็มหน้าจอ
    },
    text: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
    },
    mainContainer: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    statusBanner: {
        paddingTop: 10,
        paddingBottom: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
    },
    loginBox: {
        flex: 1,
        // justifyContent: 'center',
        padding: 25,
    },
    header: {
        fontSize: 42,
        fontWeight: 'bold',
        marginTop: 50,
        marginBottom: 30,
        textAlign: 'center',
        color: '#f5f5f5',
    },
    input: {
        backgroundColor: '#fff',
        fontSize: 20,
        padding: 15,
        borderRadius: 3,
        borderWidth: 1,
        borderColor: '#ddd',
        textAlign: 'center',
    },
    button: {
        // marginHorizontal: 40,
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 3,
        alignItems: 'center',
        marginTop: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
    bgWarning: { backgroundColor: '#c0aa51' },
    bgSuccess: { backgroundColor: '#3da375' },
    bgDanger: { backgroundColor: '#eb6d5f' },
    statusText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },


    centeredView: {
        flex: 1,
        justifyContent: 'center',
    },
    modalView: {
        margin: 10,
        backgroundColor: 'white',
        borderRadius: 5,
        padding: 5,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    buttonOpen: {
        backgroundColor: '#F194FF',
    },
    buttonClose: {
        backgroundColor: '#2196F3',
    },
    textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
    },
    flexRow: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    tabHeader: {
        paddingTop: 1,
        paddingBottom: 1,
        backgroundColor: '#ffffff',
        color: '#000000',
    },
    Box: {
        flex: 1,
        // justifyContent: 'center',
        backgroundColor: '#ffffff',
        paddingHorizontal: 10,
        paddingBottom: 25,
        paddingTop: 25,
    },
    iconBox: {
        width: 50,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dropdown: {
        height: 50,
        width: 100,
        borderColor: '#FFF',
        borderWidth: 0.5,
        borderRadius: 8,
        paddingHorizontal: 8,
        backgroundColor: 'white',
    },
    placeholderStyle: { fontSize: 16 },
    selectedTextStyle: { fontSize: 16 },
    cardContainer: {
        padding: 4,
    },

    card: {
        width: '100%',
        paddingVertical: 10,
        paddingHorizontal: 10,
        marginTop: 5,
        backgroundColor: 'white',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#dee2e6',
        flexDirection: 'row', // Align items horizontally
        justifyContent: 'space-between',
        alignItems: 'center',
        // Shadow for Android & iOS
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    infoSection: {
        flex: 1,
    },
    col: {
        flex: 1,               // แบ่งพื้นที่เท่าๆ กัน (เหมือน col-sm ที่ไม่มีตัวเลข)
        padding: 0,           // เว้นระยะภายในแต่ละคอลัมน์
        borderWidth: 1,
        borderRadius: 0,
        borderColor: '#fff',
    },
    backdrop: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        opacity: 0,
        backgroundColor: 'black',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
    },
    containerBox: {
        zIndex: 2,
        opacity: 1,
        backgroundColor: 'transparent',
    },
    fab: {
        position: 'absolute', // ✅ ทำให้ปุ่มลอยตัว
        width: 50,
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
        right: 0, // ชิดขวา 20
        top: '50%', // ชิดล่าง 20
        borderRadius: 30, // ครึ่งหนึ่งของความกว้างเพื่อให้ปุ่มกลม
        // 💡 เพิ่มเงา (Shadow) สำหรับ iOS และ Android
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    btn: {
        padding: 10,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    statusBanner2: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3, // เพิ่มเงาสำหรับ Android
        shadowColor: '#000', // เพิ่มเงาสำหรับ iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
    },
    bgWhite: { backgroundColor: '#ffffff' },
    bgBlue: { backgroundColor: '#1100d0' },
    itemTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    itemSubtitle: {
        fontSize: 14,
        color: '#666',
    },
    invoiceCard: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        // เงา (Shadow) สำหรับ iOS และ Android
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        minHeight: 80,
    },
    actionSection: {
        flexDirection: 'row',
        gap: 8,
    },
    dateText: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    invoiceNo: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    row: {
        flexDirection: 'row', // ✅ เทียบเท่า d-flex (จัดวางแนวนอน)
        width: '100%',        // ให้แถวกว้างเต็มหน้าจอ
    },
    leftColumn: {
        flex: 8,              // ✅ เทียบเท่า width: 80% (อัตราส่วน 8 จาก 10)
        backgroundColor: 'lightblue', // ใส่สีเพื่อให้เห็นภาพ
    },
    rightColumn: {
        flex: 2,              // ✅ เทียบเท่า width: 20% (อัตราส่วน 2 จาก 10)
        backgroundColor: 'lightcoral',
    },
});