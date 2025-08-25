using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using VRGlovePlugin;

public class GloveController : MonoBehaviour
{
    private VRGlovePlugin.VRGlovePlugin glove;

    void Start()
    {
        // Replace "192.168.1.1" and "1234" with the actual IP address and port of your glove.
        glove = new VRGlovePlugin.VRGlovePlugin("192.168.1.2", 1234);
    }

    void Update()
    {
        HandData[] handData = glove.GetHandData();

        for (int i = 0; i < handData.Length; i++)
        {
            Debug.Log("Finger " + (i+1) + ": " + HandDataToString(handData[i]));
        }

    }

    private string HandDataToString(HandData handData)
    {
        return $"XAcceleration: {handData.XAcceleration}, YAcceleration: {handData.YAcceleration}, ZAcceleration: {handData.ZAcceleration}, XRotation: {handData.XRotation}, YRotation: {handData.YRotation}, ZRotation: {handData.ZRotation}";
    }

} 
 