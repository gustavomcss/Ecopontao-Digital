// Import React
import { StyleSheet, View, Text } from 'react-native';
import { MapPin, Sprout, Route } from 'lucide-react-native';

export default function About() {
    const steps = [
        "Localize o ecoponto mais próximo.",
        "Veja quais tipos de resíduos são aceitos.",
        "Aprenda a separar e descartar de forma correta."
    ];

    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Descrição do App</Text>

            <View style={styles.sectionContent}>
                <View style={styles.infoBox}>
                    <View style={styles.infoBoxTitleContainer}><MapPin size={24} color="#006432" /><Text style={styles.infoBoxTitle}>O que são ecopontos?</Text></View>

                    <View style={styles.infoBoxContent}>
                        <Text style={styles.infoBoxText}>Ecopontos são locais públicos para descarte correto e gratuito de diversos tipos de resíduos, como pequenos volumes de entulho, móveis velhos, podas de árvores, materiais recicláveis e volumosos.</Text>
                        
                        <Text style={styles.infoBoxText}>Eles combatem o descarte irregular, facilitam a reciclagem e contribuem para a limpeza das cidades, direcionando os materiais para o tratamento adequado.</Text>
                    </View>
                </View>

                <View style={styles.infoBox}>
                    <View style={styles.infoBoxTitleContainer}><Sprout size={24} color="#006432" /><Text style={styles.infoBoxTitle}>Descartar corretamente é cuidar do futuro!</Text></View>

                    <View style={styles.infoBoxContent}>
                        <Text style={styles.infoBoxText}>O objetivo desse site é  mostrar onde estão os ecopontos da cidade e explicar quais materiais cada um recebe.  Para que você possa fazer o descarte de maneira mais fácil e sustentável. Visto que, os ecopontos são de suma importância para a preservação do meio ambiente, saúde pública, limpeza urbana e melhoria da qualidade de vida da população.</Text>
                        
                        <Text style={styles.infoBoxText}>Aqui você encontra informações claras sobre resíduos recicláveis e reaproveitáveis, além de dicas práticas para dar o destino certo ao que não serve mais.</Text>
                    </View>
                </View>

                <View style={styles.infoBox}>
                    <View style={styles.infoBoxTitleContainer}><Route size={24} color="#006432" /><Text style={styles.infoBoxTitle}>Como funciona?</Text></View>

                    <View style={styles.infoBoxContent}>
                        <View style={styles.infoBoxList}>
                            {steps.map((item, index) => (
                                <Text key={index} style={styles.infoBoxItem}>• {item}</Text>
                            ))}
                        </View>

                        <Text style={styles.infoBoxText}>Participe deixando suas <Text style={{ fontWeight: 'bold' }}>dúvidas, ideias e sugestões</Text> para melhorar ainda mais o serviço!</Text>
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

    infoBoxList: {
        backgroundColor: '#F5FAFA',
        gap: 8,
        padding: 16,
        marginHorizontal: -4,
        borderRadius: 12,
        borderLeftWidth: 2,
        borderLeftColor: '#4BAF50',
    },

    infoBoxItem: {
        color: '#000000',
        fontSize: 16,
        lineHeight: 22,
        textAlign: 'justify',
    },
});