import React, { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Keyboard
} from 'react-native';

export default function App() {

    const [input, setInput] = useState('');
    const [saved, setSaved] = useState('Chưa lưu nội dung');

    // Xử lý nút Lưu
    const handleSave = () => {
        const content = input.trim();

        if (content === '') {
            return;
        }

        setSaved(content);
        Keyboard.dismiss();
    };

    // Xử lý nút Xóa
    const handleClear = () => {
        setInput('');
        setSaved('Chưa lưu nội dung');
        Keyboard.dismiss();
    };

    return (
        <View style={styles.container}>

            <Text style={styles.title}>
                GHI NHỚ NHANH
            </Text>

            <Text style={styles.subtitle}>
                Nhập và lưu nội dung ghi nhớ
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Nhập nội dung..."
                value={input}
                onChangeText={setInput}
                multiline
            />

            <View style={styles.buttonRow}>

                <TouchableOpacity
                    style={styles.saveButton}
                    onPress={handleSave}
                >
                    <Text style={styles.buttonText}>
                        Lưu
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.clearButton}
                    onPress={handleClear}
                >
                    <Text style={styles.buttonText}>
                        Xóa
                    </Text>
                </TouchableOpacity>

            </View>

            <View style={styles.resultBox}>

                <Text style={styles.resultTitle}>
                    Nội dung đã lưu
                </Text>

                <Text style={styles.resultText}>
                    {saved}
                </Text>

            </View>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#F1F5F9',
        padding: 20,
        paddingTop: 60
    },

    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1E40AF',
        textAlign: 'center'
    },

    subtitle: {
        fontSize: 15,
        color: '#64748B',
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 30
    },

    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 10,
        padding: 15,
        minHeight: 100,
        fontSize: 16,
        textAlignVertical: 'top'
    },

    buttonRow: {
        flexDirection: 'row',
        marginTop: 20,
        gap: 15
    },

    saveButton: {
        flex: 1,
        backgroundColor: '#2563EB',
        padding: 15,
        borderRadius: 8
    },

    clearButton: {
        flex: 1,
        backgroundColor: '#DC2626',
        padding: 15,
        borderRadius: 8
    },

    buttonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
        textAlign: 'center'
    },

    resultBox: {
        marginTop: 30,
        padding: 20,
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#CBD5E1'
    },

    resultTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1E40AF',
        marginBottom: 15
    },

    resultText: {
        fontSize: 16,
        color: '#334155'
    }

}); 
