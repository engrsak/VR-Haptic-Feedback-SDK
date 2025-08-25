# VR Haptic Feedback SDK for Unity with Custom Glove Integration

This project is a Unity-compatible SDK that enables real-time communication between a custom-built haptic glove and a VR environment. It uses a socket-based protocol to allow seamless interaction feedback when the user touches, grabs, or holds virtual objects using hand tracking in VR.

## 🧠 Features

- Socket-based SDK for glove data communication
- Unity integration (just import and change IP)
- Real-time haptic feedback on grab/touch/hold
- Custom haptic glove hardware support
- Plug-and-play architecture

## 🚀 Getting Started

#### Prerequisites

- Unity 2020 or later
- Custom haptic glove hardware
- VR headset (Oculus/HTC Vive/Meta Quest etc.)
- .NET-compatible environment

#### Installation

1. Clone the repository or download the ZIP:

   ```bash
   git clone https://github.com/yourusername/vr-haptic-feedback-sdk.git
2. Open your Unity project.
3. Drag and drop the /socket folder or its contents into your Unity Assets folder.
4. Modify the IP address in the socket script to match your glove's server IP.

#### Usage

1. Start your glove hardware and ensure it's sending data.
2. Run the Unity scene.
3. Touch, grab, or hold objects to feel haptic feedback in real-time.

## ⚙️ Configuration

In the socket communication script, set your glove's IP and port:

```csharp
string serverIp = "192.168.0.XX"; // Set your glove's IP here
int port = 12345;                 // Set your desired port
```

## 🛠️ To-Do / Future Development

- Add support for multiple gloves (left/right), Unity Editor GUI to manage connection, Visual debugger for glove input, Cross-platform support (Linux/Mac), Optimize latency and response times  

## 🤝 Contributing

Pull requests and feedback are welcome! If you have suggestions or improvements, feel free to fork and submit a PR.



