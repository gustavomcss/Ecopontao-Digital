// Import React
import { StyleSheet, View, Text } from 'react-native';
import { Phone, Mail } from 'lucide-react-native';

export default function Comunication() {
    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Canal de Comunicação</Text>

            <View style={styles.sectionContent}>
                <View style={styles.infoBox}>
                    <View style={styles.infoBoxContent}>
                        <Text style={styles.infoBoxText}>Conheça os canais de comunicação para esclarecimento de dúvidas à população sobre coleta seletiva e pontos de descarte.</Text>

                        <View style={styles.card}>
                            <Text style={styles.cardTitle}>Secretaria Municipal de Meio Ambiente e da Causa Animal</Text>

                            <View style={styles.cardContent}>
                                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 }}>
                                    <Phone size={16} color="#006432" />
                                    <Text style={styles.cardText}>(34) 3271-8293</Text>
                                </View>

                                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 }}>
                                    <Mail size={16} color="#006432" />
                                    <Text style={styles.cardText}>meioambiente@ituiutaba.mg.gov.br</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    section: {
        gap: 32,
        paddingVertical: 32,
        paddingHorizontal: 16,
    },

    sectionTitle: {
        color: '#006432',
        fontWeight: 'bold',
        fontSize: 24,
        textAlign: 'center',
        lineHeight: 28,
    },

    sectionContent: {
        gap: 24,
    },

    infoBox: {
        backgroundColor: '#FFFFFF',
        gap: 18,
        padding: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E1F0EB',
        boxShadow: '0px 4px 8px 4px rgba(0, 100, 50, 0.15)',
    },

    infoBoxTitleContainer: {
        backgroundColor: '#F0FAF5',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 12,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#006432',
    },

    infoBoxTitle: {
        color: '#006432',
        flex: 1,
        fontWeight: 'bold',
        fontSize: 18,
        lineHeight: 24,
    },

    infoBoxContent: {
        gap: 16,
        paddingHorizontal: 4,
    },

    infoBoxText: {
        color: '#000000',
        fontSize: 16,
        textAlign: 'justify',
        lineHeight: 24,
    },

    card: {
        backgroundColor: '#E6F5EB',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 24,
        padding: 20,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#4CAF50',
        boxShadow: '0px 4px 8px 0px rgba(0, 100, 50, 0.15)',
    },

    cardTitle: {
        color: '#006432',
        fontWeight: 'bold',
        fontSize: 18,
        textAlign: 'center',
        lineHeight: 24,
    },

    cardContent: {
        gap: 12,
        width: '100%',
    },

    cardText: {
        color: '#000000',
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 22,
    },
});