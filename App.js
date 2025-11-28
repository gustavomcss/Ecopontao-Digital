// Import React
import { StyleSheet, ScrollView, View } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

// Import Components
import Header from './components/Header';
import About from './sections/About';
import GeoPoints from './sections/GeoPoints';
import Orientations from './sections/Orientations';
import Awareness from './sections/Awareness';
import Calendar from './sections/Calendar';
import Comunication from './sections/Comunication';

export default function App() {

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.appView} edges={["top"]}>
                <StatusBar barStyle="dark-content" hidden={false}/>

                <Header />

                <View style={styles.mainView}>
                    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
                        <About />

                        <GeoPoints />

                        <Orientations />

                        <Awareness />

                        <Calendar />

                        <Comunication />
                    </ScrollView>
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    );
};

const styles = StyleSheet.create({
    appView: {
        backgroundColor: '#FFFFFF',
        flex: 1,
    },

    mainView: {
        backgroundColor: '#FFFFFF', // #C8FFE1
        flex: 1,
    }
});