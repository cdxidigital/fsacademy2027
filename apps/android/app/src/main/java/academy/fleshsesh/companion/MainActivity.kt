package academy.fleshsesh.companion

import android.content.Context
import android.net.Uri
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.browser.customtabs.CustomTabsIntent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.core.content.edit

private val Paper = Color(0xFFFBF2E8)
private val Garnet = Color(0xFF640D27)
private val Ink = Color(0xFF421628)
private val Coral = Color(0xFFFB6B54)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            MaterialTheme(colorScheme = MaterialTheme.colorScheme.copy(primary = Garnet, background = Paper, surface = Paper)) {
                Surface(modifier = Modifier.fillMaxSize(), color = Paper) {
                    CompanionApp(
                        confirmed = adultConfirmed(this),
                        onConfirm = { setAdultConfirmed(this, true) },
                        onOpen = { path -> openCampus(path) },
                        onExit = { quickExit() },
                    )
                }
            }
        }
    }

    private fun openCampus(path: String) {
        val intent = CustomTabsIntent.Builder().setShowTitle(true).setShareState(CustomTabsIntent.SHARE_STATE_OFF).build()
        intent.launchUrl(this, Uri.parse(BuildConfig.CAMPUS_URL.trimEnd('/') + path))
    }

    private fun quickExit() {
        setAdultConfirmed(this, false)
        val intent = CustomTabsIntent.Builder().setShowTitle(false).build()
        intent.launchUrl(this, Uri.parse("https://www.google.com/"))
        finish()
    }
}

private fun prefs(context: Context) = context.getSharedPreferences("academy", Context.MODE_PRIVATE)
private fun adultConfirmed(context: Context) = prefs(context).getBoolean("adult", false)
private fun setAdultConfirmed(context: Context, value: Boolean) = prefs(context).edit { putBoolean("adult", value) }

@Composable
private fun CompanionApp(confirmed: Boolean, onConfirm: () -> Unit, onOpen: (String) -> Unit, onExit: () -> Unit) {
    var adult by rememberSaveable { mutableStateOf(confirmed) }
    if (!adult) {
        AgeGate(onConfirm = {
            onConfirm()
            adult = true
        }, onLeave = onExit)
    } else {
        Home(onOpen = onOpen, onExit = onExit)
    }
}

@Composable
private fun AgeGate(onConfirm: () -> Unit, onLeave: () -> Unit) {
    Column(
        modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(24.dp),
        verticalArrangement = Arrangement.Center,
    ) {
        Text("18+ only", color = Garnet, fontWeight = FontWeight.Bold, style = MaterialTheme.typography.labelLarge)
        Spacer(Modifier.height(12.dp))
        Text("This companion opens adult education.", color = Garnet, style = MaterialTheme.typography.headlineMedium)
        Spacer(Modifier.height(12.dp))
        Text("Fleshsesh Academy is for adults. Confirm you are 18 or over to continue. The lessons themselves stay on the Academy site.", color = Ink, style = MaterialTheme.typography.bodyLarge)
        Spacer(Modifier.height(24.dp))
        Button(onClick = onConfirm, modifier = Modifier.fillMaxWidth().height(52.dp), colors = ButtonDefaults.buttonColors(containerColor = Coral, contentColor = Garnet)) {
            Text("I am 18 or over")
        }
        Spacer(Modifier.height(12.dp))
        OutlinedButton(onClick = onLeave, modifier = Modifier.fillMaxWidth().height(52.dp)) { Text("Leave") }
    }
}

@Composable
private fun Home(onOpen: (String) -> Unit, onExit: () -> Unit) {
    Column(modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(24.dp)) {
        Spacer(Modifier.height(24.dp))
        Text("fleshsesh academy", color = Garnet, fontWeight = FontWeight.Bold, style = MaterialTheme.typography.labelLarge)
        Spacer(Modifier.height(8.dp))
        Text("Open the campus.", color = Garnet, style = MaterialTheme.typography.headlineMedium)
        Spacer(Modifier.height(8.dp))
        Text("Lessons, questions and your account open in the browser, so sign-in stays yours.", color = Ink, style = MaterialTheme.typography.bodyLarge)
        Spacer(Modifier.height(24.dp))
        Door("Learn", "Lessons and the first chapter") { onOpen("/") }
        Door("Questions", "Ask the faculty") { onOpen("/questions") }
        Door("Prices", "Beta access, no live charges") { onOpen("/pricing") }
        Door("Account", "Sign in, or your learning record") { onOpen("/account") }
        Spacer(Modifier.height(8.dp))
        OutlinedButton(onClick = onExit, modifier = Modifier.fillMaxWidth().height(52.dp)) { Text("Quick exit") }
    }
}

@Composable
private fun Door(title: String, detail: String, onClick: () -> Unit) {
    Button(
        onClick = onClick,
        modifier = Modifier.fillMaxWidth().padding(bottom = 10.dp).height(64.dp),
        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFFFDACB), contentColor = Garnet),
    ) {
        Column(Modifier.fillMaxWidth()) {
            Text(title, fontWeight = FontWeight.Bold)
            Text(detail, style = MaterialTheme.typography.bodySmall)
        }
    }
}
