// Import React
import { StyleSheet, View, Text } from 'react-native';
import { Lightbulb, Earth, HeartHandshake } from 'lucide-react-native';

export default function Awareness() {
    const education = [
        "Envolver crianças e jovens na separação dos resíduos em casa, criando hábitos desde cedo.",
        "Promover campanhas comunitárias de coleta seletiva e oficinas de reaproveitamento.",
        "Buscar informações sobre pontos de coleta disponíveis na cidade e incentivar a participação da comunidade."
    ];

    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Conscientização Cidadã</Text>

            <View style={styles.sectionContent}>
                <View style={styles.infoBox}>
                    <View style={styles.infoBoxTitleContainer}><Lightbulb size={24} color="#006432" /><Text style={styles.infoBoxTitle}>Educação e conscientização</Text></View>

                    <View style={styles.infoBoxContent}>
                        <View style={styles.infoBoxList}>
                            {education.map((item, index) => (
                                <Text key={index} style={styles.infoBoxItem}>• {item}</Text>
                            ))}
                        </View>

                        <Text style={styles.infoBoxText}>✨ Adotar essas práticas é um ato de cidadania e respeito ao planeta. Cada pequena atitude faz diferença na construção de um futuro mais sustentável.</Text>
                    </View>
                </View>

                <View style={styles.infoBox}>
                    <View style={styles.infoBoxTitleContainer}><Earth size={24} color="#006432" /><Text style={styles.infoBoxTitle}>Por que os Ecopontos são importantes para o meio ambiente?</Text></View>

                    <View style={styles.infoBoxContent}>
                        <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>1. Redução da poluição:</Text> Ecopontos evitam que entulhos, móveis velhos, resíduos da construção civil, eletrodomésticos, galhos e recicláveis sejam descartados em terrenos baldios, rios e vias públicas.</Text>
                        <Text style={styles.infoBoxText}>Quando o lixo é descartado de forma incorreta, ele polui o solo e a água; favorece enchentes (por entupir bueiros e rios); causa mau cheiro e proliferação de vetores (ratos, mosquitos etc.).</Text>

                        <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>2. Aumento da reciclagem e reaproveitamento:</Text> Muitos materiais recebidos nos ecopontos podem ser reciclados ou passar por triagem: madeira vira biomassa, resíduos da construção viram base para pavimentação, recicláveis voltam para a indústria. Isso reduz o consumo de recursos naturais e diminui a quantidade de lixo enviada a aterros.</Text>

                        <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>3. Redução de emissões:</Text> Quando materiais são reciclados ou reaproveitados, evita-se a produção de novos materiais “do zero”, o que significa menos gasto de energia e menos emissão de CO₂.</Text>
                    </View>
                </View>

                <View style={styles.infoBox}>
                    <View style={styles.infoBoxTitleContainer}><HeartHandshake size={24} color="#006432" /><Text style={styles.infoBoxTitle}>Por que os Ecopontos são importantes para a população?</Text></View>

                    <View style={styles.infoBoxContent}>
                        <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>1. Melhoria da qualidade de vida:</Text> Bairros com descarte irregular sofrem com mau cheiro, entulho nas ruas e riscos de doenças. Com Ecopontos acessíveis, a comunidade fica mais limpa, segura e agradável.</Text>

                        <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>2. Facilidade e economia:</Text> A população tem um local próprio, gratuito (na maioria das cidades) e organizado para levar: Pequenos volumes de entulho, móveis, eletrodomésticos, recicláveis. Isso evita gastos com serviços particulares e dá uma alternativa prática ao cidadão.</Text>

                        <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>3. Valorização dos bairros:</Text> Áreas com menos lixo jogado nas ruas ficam mais bonitas e ganham valorização imobiliária, além de atrair mais cuidado e investimentos públicos.</Text>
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
        boxShadow: '0px 4px 8px 4px rgba(0, 100, 50, 0.15)'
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