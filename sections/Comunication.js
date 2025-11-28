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
                                    <Phone size={16} color="#000000" />
                                    <Text style={styles.cardText}><Text style={{ fontWeight: 'bold' }}>Telefone:</Text> (34) 3271-8293</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 }}>
                                    <Mail size={16} color="#000000" />
                                    <Text style={styles.cardText}><Text style={{ fontWeight: 'bold' }}>Email:</Text> meioambiente@ituiutaba.mg.gov.br</Text>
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
        fontSize: 20,
        textAlign: 'center',
        lineHeight: 22,
    },

    sectionContent: {
        gap: 48,
    },

    infoBox: {
        gap: 24,
    },

    infoBoxTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    infoBoxTitle: {
        fontWeight: 'bold',
        fontSize: 18,
    },

    infoBoxContent: {
        gap: 16,
    },

    infoBoxText: {
        fontSize: 16,
        textAlign: 'justify',
        lineHeight: 22,
    },

    card: {
        backgroundColor: '#C8FFE1',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 24,
        padding: 16,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#006432',
    },

    cardTitle: {
        fontWeight: 'bold',
        fontSize: 18,
        textAlign: 'center',
        lineHeight: 22,
    },

    cardContent: {
        gap: 8,
    },

    cardText: {
        fontSize: 16,
    },
});