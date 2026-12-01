import * as React from 'react';
import { createMedia } from '@artsy/fresnel';
import {
  Button,
  Container,
  Grid,
  Header,
  Icon,
  Image,
  List,
  Menu,
  Segment,
  Statistic,
  Sidebar,
  Visibility,
} from 'semantic-ui-react';
import { logClickCreateACommitteeButton, logClickLogInButton, logClickSignupButton } from '../modules/analytics';
import Loading from '../components/Loading';
//import { ShareCapabilities } from '../components/share-hints';

const HomepageMedia = createMedia({
  breakpoints: {
    mobile: 320,
    tablet: 768,
    computer: 992,
    largeScreen: 1200,
    widescreen: 1920,
  },
});

const homepageMediaStyles = HomepageMedia.createMediaStyle();
const { Media, MediaContextProvider } = HomepageMedia;

interface HomepageHeadingProps {
  mobile: boolean;
}

const REPO_LINK_ORIGINAL = 'https://github.com/MaxwellBo/Muncoordinated-2';
const REPO_LINK_NEW = 'https://github.com/penny2k8/vi-Muncoordinated-2';

/* eslint-disable react/no-multi-comp */
/* Heads up! HomepageHeading uses inline styling, however it's not the best practice. Use CSS or styled components for
 * such things.
 */
const HomepageHeading = ({ mobile }: HomepageHeadingProps) => (
  <Container text style={{ maxWidth: '100%', padding: '0 1em' }}>
    <Header
      as="h1"
      content="vi-Muncoordinated"
      inverted
      style={{
        fontSize: mobile ? '2em' : '4em',
        fontWeight: 'normal',
        marginBottom: 0,
        marginTop: mobile ? '1.5em' : '3em',
        overflowWrap: 'break-word',
        wordBreak: 'break-word',
      }}
    />
    <Header
      as="h2"
      content="Phần mềm quản lý hội đồng dành cho các hội nghị mô phỏng Liên Hợp Quốc - phiên bản Việt hóa"
      inverted
      style={{
        fontSize: mobile ? '1.25em' : '1.7em',
        fontWeight: 'normal',
        marginTop: mobile ? '0.5em' : '1.5em',
        overflowWrap: 'break-word',
        wordBreak: 'break-word',
      }}
    />
    <br />
    <Button as="a" primary size="huge" href="/onboard" onClick={logClickCreateACommitteeButton}>
      Tạo hội đồng mới
      <Icon name="arrow right" />
    </Button>
    <br />
  </Container>
)

interface DesktopContainerProps {
  children?: React.ReactNode;
}

interface DesktopContainerState {
  fixed: boolean;
}

/* Heads up!
 * Neither Semantic UI nor Semantic UI React offer a responsive navbar, however, it can be implemented easily.
 * It can be more complicated, but you can create really flexible markup.
 */

class DesktopContainer extends React.Component<DesktopContainerProps, DesktopContainerState> {
  constructor(props: DesktopContainerProps) {
    super(props);

    this.state = {
      fixed: false
    };
  }

  hideFixedMenu = () => {
    this.setState({ fixed: false });
  }

  showFixedMenu = () => {
    this.setState({ fixed: true });
  }

  render() {
    const { children } = this.props;
    const { fixed } = this.state;

    // Semantic-UI-React/src/addons/Responsive/Responsive.js
    return (
      <>
      {/* @ts-ignore */}
        <Visibility once={false} onBottomPassed={this.showFixedMenu} onBottomPassedReverse={this.hideFixedMenu}>
          <Segment inverted textAlign="center" style={{ minHeight: 700, padding: '1em 0em', width: '100%' }} vertical>
            <Menu
              fixed={fixed ? 'top' : undefined}
              inverted={!fixed}
              pointing={!fixed}
              secondary={!fixed}
              size="large"
            >
              <Container>
                <Menu.Item as="a" active>Trang chủ</Menu.Item>
                <Menu.Item position="right">
                  <Button as="a" href="/onboard" inverted={!fixed} onClick={logClickLogInButton}>
                    Đăng nhập
                  </Button>
                  <Button as="a" href="/onboard" inverted={!fixed} primary={fixed} style={{ marginLeft: '0.5em' }} onClick={logClickSignupButton}>
                    Đăng ký
                  </Button>
                </Menu.Item>
              </Container>
            </Menu>
            <HomepageHeading mobile={false} />
          </Segment>
        </Visibility>
        {children}
        </>
    );
  }
}

interface MobileContainerProps {
  children?: React.ReactNode;
}

interface MobileContainerState {
  sidebarOpened: boolean;
}

class MobileContainer extends React.Component<MobileContainerProps, MobileContainerState> {
  constructor(props: MobileContainerProps) {
    super(props);

    this.state = {
      sidebarOpened: false
    };
  }

  handlePusherClick = () => {
    const { sidebarOpened } = this.state;

    if (sidebarOpened) {
      this.setState({ sidebarOpened: false });
    }
  }

  handleToggle = () => {
    this.setState({ sidebarOpened: !this.state.sidebarOpened });
  }

  render() {
    const { children } = this.props;
    const { sidebarOpened } = this.state;

    return (
      <>
        <Sidebar.Pushable>
          <Sidebar as={Menu} animation="push" inverted vertical visible={sidebarOpened}>
            <Menu.Item as="a" active>Home</Menu.Item>
            <Menu.Item as="a" href="/onboard" onClick={logClickLogInButton}>Đăng nhập</Menu.Item>
            <Menu.Item as="a" href="/onboard" onClick={logClickSignupButton}>Đăng ký</Menu.Item>
          </Sidebar>

          <Sidebar.Pusher dimmed={sidebarOpened} onClick={this.handlePusherClick} style={{ minHeight: '100vh' }}>
            <Segment inverted textAlign="center" style={{ minHeight: 350, padding: '1em 0em', width: '100%' }} vertical>
              <Container>
                <Menu inverted pointing secondary size="large">
                  <Menu.Item onClick={this.handleToggle}>
                    <Icon name="sidebar" />
                  </Menu.Item>
                  <Menu.Item as="a" active>Trang chủ</Menu.Item>
                  <Menu.Item position="right">
                    <Button as="a" inverted size="small" href="/onboard" onClick={logClickLogInButton}>
                      Đăng nhập
                    </Button>
                    <Button as="a" inverted primary size="small" href="/onboard" style={{ marginLeft: '0.5em' }} onClick={logClickSignupButton}>
                      Đăng ký
                    </Button>
                  </Menu.Item>
                </Menu>
              </Container>
              <HomepageHeading mobile={true} />
            </Segment>

            {children}
          </Sidebar.Pusher>
        </Sidebar.Pushable>
      </>
    );
  }
}

interface ResponsiveContainerProps {
  children?: React.ReactNode;
}

const ResponsiveContainer = ({ children }: ResponsiveContainerProps) => (
  <>
    <style>{homepageMediaStyles}</style>
    <MediaContextProvider>
      <Media greaterThanOrEqual="tablet">
        <DesktopContainer>{children}</DesktopContainer>
      </Media>
      <Media at="mobile">
        <MobileContainer>{children}</MobileContainer>
      </Media>
    </MediaContextProvider>
  </>
);

export default class Homepage extends React.Component<{}, { 
  committeeNo?: number,
  delegateNo?: number
}> {
  constructor(props: {}) {
    super(props);
    this.state = {};
  }

  renderStatistics() {
    return (
      <Statistic.Group textAlign="center">
        <Statistic>
          <Statistic.Value>{this.state.committeeNo || <Loading small />}</Statistic.Value>
          <Statistic.Label>Hội đồng đã tạo</Statistic.Label>
        </Statistic>
        <Statistic>
          <Statistic.Value>{this.state.delegateNo || <Loading small />}</Statistic.Value>
          <Statistic.Label>Đại biểu tham gia</Statistic.Label>
        </Statistic>
      </Statistic.Group>
    );
  }

  render() {
    return (
      <ResponsiveContainer>
        <Segment style={{ padding: '3em 0em', width: '100%' }} vertical>
          <Container>
          <Grid stackable verticalAlign="middle">
            <Grid.Row>
              <Grid.Column width={8}>
                <Header as="h3" style={{ fontSize: '2em' }}>Tính hợp tác cao</Header>
                {/* <p style={{ fontSize: '1.33em' }}>
                  Chỉ với một đường link, đại biểu có thể: <br />
                  <ShareCapabilities />
                </p> */}
                <p style={{ fontSize: '1.33em' }}>
                  Toàn bộ thay đổi sẽ hiển thị và theo dõi được theo thời gian thực. Nó giống như Google Docs dành cho MUN vậy!
                </p>
                <p style={{ fontSize: '1.33em' }}>
                  Nhiều người có thể cùng quản lý một hội đồng lớn và sử dụng chung một tài khoản.
                </p>
                <Header as="h3" style={{ fontSize: '2em' }}>Lưu lên máy chủ đám mây và đồng bộ hóa</Header>
                <p style={{ fontSize: '1.33em' }}>
                  Toàn bộ dữ liệu của hội đồng sẽ được lưu lên máy chủ, giúp bạn dễ dàng tiếp tục hoạt động của một phiên họp mới mà không cần nhập lại dữ liệu.
                </p>
                <p style={{ fontSize: '1.33em' }}>
                  Ngoài ra, toàn bộ dữ liệu của bản tiếng Việt sẽ được lưu chung và đồng bộ hóa với máy chủ với phần mềm Muncoordinated gốc, nên bạn không cần phải nhập lại dữ liệu nếu muốn chuyển đổi về phiên bản gốc <i>(trừ phần quốc gia thành viên hội đồng, chúng mình sẽ cố gắng đồng bộ hóa. Phiên bản hoàn thiện sẽ ra mắt sớm thôi!)</i>.
                </p>
              </Grid.Column>
              <Grid.Column floated="right" width={8}>
                <Image
                  bordered
                  rounded
                  fluid
                  src="/promo_new.png"
                />
              </Grid.Column>
            </Grid.Row>
            <Grid.Row>
              <Grid.Column width={8}>
                <Header as="h3" style={{ fontSize: '2em' }}>Tính năng đa dạng</Header>
                <div style={{ fontSize: '1.33em' }}>
                  Phần mềm hỗ trợ: <br />
                  <List as="ul">
                    <List.Item as="li">Phiên thảo luận mở và thảo luận kín</List.Item>
                    <List.Item as="li">Nghị quyết và các đề xuất chỉnh sửa</List.Item>
                    <List.Item as="li">Các kiến nghị</List.Item>
                    <List.Item as="li">Biểu quyết</List.Item>
                    <List.Item as="li">Thêm các đoàn đại biểu hoặc quốc gia khác</List.Item>
                    <List.Item as="li">Tải lên file</List.Item>
                    <List.Item as="li">Số liệu về hoạt động của các đại biểu trong hội đồng</List.Item>
                  </List>
                </div>
                <Header as="h3" style={{ fontSize: '2em' }}>Miễn phí, mã nguồn mở và được thiết kế riêng</Header>
                <p style={{ fontSize: '1.33em' }}>
                  Toàn bộ tính năng của vi-Muncoordinated đều hoàn toàn miễn phí
                </p>
                <p style={{ fontSize: '1.33em' }}>
                  Phần mềm này là phần mềm <a href="https://github.com/MaxwellBo/Muncoordinated-2">mã nguồn mở</a>, nên bạn hoàn toàn có thể điều chỉnh theo ý muốn
                </p>
                <p style={{ fontSize: '1.33em' }}>
                  Ngoài ra, phần mềm đã được thiết kế lại, bổ sung và bỏ bớt một số tính năng không cần thiết, phục vụ nhu cầu sử dụng của cộng đồng MUN Việt Nam, đặc biệt dành cho các hội đồng sử dụng tiếng Việt.
                </p>
              </Grid.Column>
              <Grid.Column floated="right" width={8}>
                <Image
                  centered
                  bordered
                  rounded
                  size="medium"
                  src="/mobile6.jpg"
                />
              </Grid.Column>
            </Grid.Row>
          </Grid>
          </Container>
        </Segment>
        <Segment inverted vertical style={{ padding: '5em 0em' }}>
          <Container>
            <Grid divided inverted stackable>
              <Grid.Row>
                <Grid.Column width={3}>
                  <Header inverted as="h4" content="Về phần mềm" />
                  <List link inverted>
                    <List.Item as="a" href={REPO_LINK_ORIGINAL}>Muncoordinated</List.Item>
                    <List.Item as="a" href={REPO_LINK_NEW}>vi-Muncoordinated</List.Item>
                    <List.Item
                      as="a"
                      href="https://github.com/penny2k8/vi-Muncoordinated-2/blob/master/LICENSE"
                    >
                      Giấy phép
                    </List.Item>
                  </List>
                </Grid.Column>
                {/*<Grid.Column width={3}>
                  <Header inverted as="h4" content= "Services"/>
                  <List link inverted>
                    <List.Item as="a" href="https://github.com/MaxwellBo/Muncoordinated-2/discussions">Forum</List.Item>
                    <List.Item as="a" href="https://github.com/MaxwellBo/Muncoordinated-2/issues">Support</List.Item>
                    <List.Item as="a" href="https://www.helpmymun.com/">MUN Resources</List.Item>
                  </List>
                </Grid.Column>*/}
                <Grid.Column width={7}>
                  <Header as="h4" inverted>Thông tin</Header>
                  <p><b>Muncoordinated</b> được phát triển bởi <a href="https://github.com/MaxwellBo">Max Bo</a>, 
                  với sự hỗ trợ của <a href="https://www.facebook.com/UQUNSA/">UQ United Nations Student Association</a>
                  </p>
                  <p><b>vi-Muncoordinated</b> được phát triển bởi <a href="https://github.com/penny2k8">Minh Le</a>,  
                  với sự hỗ trợ của <a href="https://web.facebook.com/haiphongmun">Hai Phong Model United Nations</a>
                  </p>
                  <p>© 2026</p>
                </Grid.Column>
              </Grid.Row>
            </Grid>
          </Container>
        </Segment>
      </ResponsiveContainer>
    );
  }
}
