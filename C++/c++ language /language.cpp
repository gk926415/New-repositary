#include <iostream>
#include <string>
#include <chrono>
#include <vector>
#include <cstdlib>
#include <ctime>
#include <iomanip>

using namespace std;
using namespace std::chrono;

int main() {
    // प्रैक्टिस के लिए पैराग्राफ की लिस्ट
    vector<string> paragraphs = {
        "The quick brown fox jumps over the lazy dog near the river bank.",
        "Programming in C++ requires logic, patience, and regular practice.",
        "Success is not final, failure is not fatal: it is the courage to continue that counts."
    };

    // रैंडम पैराग्राफ चुनने के लिए
    srand(time(0));
    string targetText = paragraphs[rand() % paragraphs.size()];

    cout << "========================================\n";
    cout << "       C++ TYPING SPEED TEST APP        \n";
    cout << "========================================\n\n";
    cout << "Niche diye gaye paragraph ko type karein aur Enter dabayein:\n\n";
    cout << "\"" << targetText << "\"\n\n";
    
    cout << "Shuru karne ke liye Enter dabayein...";
    cin.get();

    cout << "\nAb type karna shuru karein:\n> ";

    // टाइमर शुरू करें
    auto startTime = high_resolution_clock::now();
    
    string userInput;
    getline(cin, userInput);

    // टाइमर रोकें
    auto endTime = high_resolution_clock::now();

    // समय की गणना (सेकंड और मिनट में)
    duration<double> elapsed = endTime - startTime;
    double seconds = elapsed.count();
    double minutes = seconds / 60.0;

    // सही और गलत कैरेक्टर्स की गिनती
    int correctChars = 0;
    int minLength = min(targetText.length(), userInput.length());

    for (int i = 0; i < minLength; i++) {
        if (targetText[i] == userInput[i]) {
            correctChars++;
        }
    }

    int errors = max(targetText.length(), userInput.length()) - correctChars;

    // WPM और Accuracy की गणना
    double grossWPM = (userInput.length() / 5.0) / minutes;
    double netWPM = max(0.0, grossWPM - (errors / minutes));
    double accuracy = (targetText.length() > 0) ? ((double)correctChars / targetText.length()) * 100.0 : 0.0;

    // रिजल्ट दिखाएं
    cout << "\n========================================\n";
    cout << "                RESULT                  \n";
    cout << "========================================\n";
    cout << fixed << setprecision(2);
    cout << "Time Taken   : " << seconds << " seconds\n";
    cout << "Gross Speed  : " << grossWPM << " WPM\n";
    cout << "Net Speed    : " << netWPM << " WPM\n";
    cout << "Accuracy     : " << accuracy << "%\n";
    cout << "Errors       : " << errors << " characters\n";
    cout << "========================================\n";

    return 0;
}