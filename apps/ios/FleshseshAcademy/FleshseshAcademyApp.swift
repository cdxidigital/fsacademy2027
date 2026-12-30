import SwiftUI

@main
struct FleshseshAcademyApp: App {
    var body: some Scene {
        WindowGroup {
            RootView()
        }
    }
}

struct RootView: View {
    @AppStorage(Campus.adultKey) private var adult = false
    @Environment(\.dynamicTypeSize) private var typeSize

    var body: some View {
        NavigationStack {
            Group {
                if adult {
                    HomeView(onExit: { adult = false })
                } else {
                    AgeView(onConfirm: { adult = true })
                }
            }
            .frame(maxWidth: 640)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(Color(red: 251 / 255, green: 242 / 255, blue: 232 / 255))
        }
        .dynamicTypeSize(typeSize > .accessibility3 ? .accessibility3 : typeSize)
    }
}

struct AgeView: View {
    var onConfirm: () -> Void
    @Environment(\.openURL) private var openURL

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                Text("18+ only")
                    .font(.headline)
                    .foregroundStyle(Color(red: 100 / 255, green: 13 / 255, blue: 39 / 255))
                Text("This companion opens adult education.")
                    .font(.largeTitle.weight(.bold))
                    .foregroundStyle(Color(red: 100 / 255, green: 13 / 255, blue: 39 / 255))
                Text("Fleshsesh Academy is for adults. Confirm you are 18 or over to continue. The lessons themselves stay on the Academy site.")
                    .font(.body)
                Button("I am 18 or over", action: onConfirm)
                    .buttonStyle(.borderedProminent)
                    .tint(Color(red: 251 / 255, green: 107 / 255, blue: 84 / 255))
                    .foregroundStyle(Color(red: 100 / 255, green: 13 / 255, blue: 39 / 255))
                    .frame(maxWidth: .infinity, minHeight: 52)
                Button("Leave") { openURL(URL(string: "https://www.google.com/")!) }
                    .frame(maxWidth: .infinity, minHeight: 52)
            }
            .padding(24)
        }
        .navigationTitle("fleshsesh academy")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct HomeView: View {
    var onExit: () -> Void
    @State private var destination: URL?

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 12) {
                Text("Open the campus.")
                    .font(.largeTitle.weight(.bold))
                    .foregroundStyle(Color(red: 100 / 255, green: 13 / 255, blue: 39 / 255))
                Text("Lessons, questions and your account open in Safari, so sign-in stays yours.")
                    .font(.body)
                Door(title: "Learn", detail: "Lessons and the first chapter") { destination = Campus.url("/") }
                Door(title: "Questions", detail: "Ask the faculty") { destination = Campus.url("/questions") }
                Door(title: "Prices", detail: "Beta access, no live charges") { destination = Campus.url("/pricing") }
                Door(title: "Account", detail: "Sign in, or your learning record") { destination = Campus.url("/account") }
                Button("Quick exit", action: onExit)
                    .frame(maxWidth: .infinity, minHeight: 52)
            }
            .padding(24)
        }
        .navigationTitle("fleshsesh academy")
        .navigationBarTitleDisplayMode(.inline)
        .sheet(item: $destination) { url in
            SafariView(url: url)
                .ignoresSafeArea()
        }
    }
}

struct Door: View {
    let title: String
    let detail: String
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(.headline)
                Text(detail).font(.subheadline)
            }
            .frame(maxWidth: .infinity, minHeight: 64, alignment: .leading)
            .padding(.horizontal, 16)
        }
        .buttonStyle(.bordered)
        .tint(Color(red: 100 / 255, green: 13 / 255, blue: 39 / 255))
    }
}

extension URL: @retroactive Identifiable {
    public var id: String { absoluteString }
}
